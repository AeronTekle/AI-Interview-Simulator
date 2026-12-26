"""Check both private and public project modes with disposable data."""
import contextlib, io, json, sys, tempfile
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parents[1]))
import interview as p
import study
assert len(study.SECTIONS)==284 and len(study.STUDY)==31
assert len({c['ask'] for c in study.SECTIONS.values()})==284
with contextlib.redirect_stdout(io.StringIO()) as matches:
    study.search("context window")
assert "context window" in matches.getvalue().lower()

assert len(p.CARDS)==25 and len({c['source'] for c in p.CARDS.values()})==25
assert set(p.CARDS)==set(" ".join(r[1] for r in p.ROUTES).split())
assert all(len(keys.split())==5 for _,keys in p.ROUTES)
assert (p.ROOT/'.agents/skills/ai-interview/SKILL.md').exists()
assert 'SKILL.md' in (p.ROOT/'AGENTS.md').read_text()
for key in p.CARDS:
    buf=io.StringIO()
    with contextlib.redirect_stdout(buf):
        p.read_card(key)
    assert p.CARDS[key]['time'] in buf.getvalue()
assert set(p.MODULES)==set(range(1,7)) and set(p.MODULES.values())==set(range(1,7))
with contextlib.redirect_stdout(io.StringIO()) as buf:
    for m in p.MODULES.values():p.read_module(m)
assert buf.getvalue().count('Anthropic module')==6
print("25 video cards and 6 routes verified.",len(list((p.KB/'transcripts').glob('*.txt'))),"caption files.")
with tempfile.TemporaryDirectory() as tmp:
    p.ROOT=Path(tmp)
    p.KB=p.ROOT/'knowledge'
    with contextlib.redirect_stdout(io.StringIO()) as refs:
        for key in p.CARDS:
            p.read_card(key)
    assert refs.getvalue().count('timestamped study notes')==25
    f=p.ROOT/'practice'/'fixture.json'
    f.parent.mkdir()
    d=dict(complete=True,opening='Opening',turns=[dict(question='Q'+str(i),answer='A'+str(i)) for i in range(5)],feedback='Review')
    f.write_text(json.dumps(d))
    with contextlib.redirect_stdout(io.StringIO()):
        p.save(f)
    result=next(f.parent.glob('*.md')).read_text()
    assert result.count('**Candidate**')==5 and result.index('Q0')<result.index('A4')<result.index('Review')
    d['turns'][1]['answer']=' '
    f.write_text(json.dumps(d))
    try:p.save(f)
    except ValueError:pass
    else:raise AssertionError('Blank answer accepted')

    # A short video is read in full. A long one is read around the chosen points.
    p.KB=p.ROOT/'knowledge'
    folder=p.KB/'transcripts'; folder.mkdir(parents=True)
    def fake(key,length):
        vid=p.CARDS[key]['source'].split('v=')[1].split('&')[0]
        (folder/(key+'.txt')).write_text('Video ID: '+vid+'\n'+'\n'.join(f'[{t//60}:{t%60:02}] line{t}' for t in range(0,length,10)))
        with contextlib.redirect_stdout(io.StringIO()) as out:p.read_card(key)
        return out.getvalue()
    assert fake('I04',600).count(' line')==60
    assert 31<=fake('K',13000).count(' line')<=62
print('Source fallback, caption windows and transcript export verified.')

# A topic offset is not evidence for every question in that topic.
for code, stamp in study.PASSAGES.items():
    key = study.SECTIONS[code]['topic']
    rows = study.captions(key)
    if rows:
        assert any(t == stamp for t, _ in rows), code
with contextlib.redirect_stdout(io.StringIO()) as refs:
    study.show("I05-1")
    study.show("I06-9")
assert "&t=66s" in refs.getvalue() and "&t=568s" in refs.getvalue()
with contextlib.redirect_stdout(io.StringIO()) as generic:
    study.show("I04-8")
assert "&t=" not in generic.getvalue()
try:
    study.cite("I06", "99:59")
except SystemExit:
    pass
else:
    raise AssertionError("Invalid caption time accepted")
print("Checked section references and untimed fallback.")
