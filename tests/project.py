"""Check both private and public project modes with disposable data."""
import contextlib, io, json, sys, tempfile
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parents[1]))
import interview as p
import study
assert len(study.SECTIONS)==222 and len(study.STUDY)==31
assert len({c['ask'] for c in study.SECTIONS.values()})==222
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
print('Source fallback and transcript export verified.')
