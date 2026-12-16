"""Search original study sections and optional private caption files. Python 3.9+."""
import json
import math
import re
import sys
from collections import Counter
from pathlib import Path
from interview import KB, CARDS, seconds

# Parse the static data literal. Never execute JavaScript from the file.
raw = (KB.parent / "docs" / "revision.js").read_text(encoding="utf-8")
STUDY = json.loads(raw.split("const revision = ", 1)[1].strip().removesuffix(";"))
SECTIONS = {f"{key}-{n}": dict(topic=key, ask=question, answer=answer,
                               at=CARDS[key]["time"] if key in CARDS else "Module " + key[1:])
            for key, card in STUDY.items()
            for n, (question, answer) in enumerate(card["qs"], 1)}
STOP = set("the and that for was from his how with have they are any you our what can when this your would should which who why where about into their there then could using does will one use just like".split())

def terms(text):
    return {t.removesuffix('s') for t in re.findall(r"[a-z0-9]{2,}", text.lower())
            if t not in STOP}

def link(key, at):
    if key not in CARDS:
        return "https://www.coursera.org/learn/ai-capabilities-and-limitations"
    return CARDS[key]['source'].split('&t=')[0] + '&t=' + str(seconds(at)) + 's'

def captions(key):
    path = KB / "transcripts" / (key + ".txt")
    if not path.exists():
        return []
    lines = path.read_text(encoding="utf-8-sig").splitlines()
    vid = CARDS[key]["source"].split("v=")[1].split("&")[0]
    if "Video ID: " + vid not in lines[:5]:
        raise ValueError("Check caption ID for " + key)
    rows = [(m[1], m[2]) for line in lines
            if (m := re.match(r"^\[(\d+:\d\d(?::\d\d)?)\]\s*(.+)", line))]
    if not rows:
        raise ValueError("No timestamped captions for " + key)
    return rows

def show(code):
    c = SECTIONS[code]
    key, at = c['topic'], c['at']
    print(code, STUDY[key]['title'], '· Topic reference', at)
    print(c['ask'], c['answer'], link(key, at), sep='\n')
    if key in CARDS:
        lines = [text for stamp, text in captions(key)
                 if -8 <= seconds(stamp) - seconds(at) < 48]
        if lines:
            print("Local topic excerpt", " ".join(lines))
        else:
            print("Study notes only for this passage.")

def ranked(query, records, limit):
    wanted = terms(query)
    docs = [(label, terms(text)) for label, text in records]
    freq = Counter(w for _, words in docs for w in words)
    scored = [(sum(math.log((len(docs)+1)/freq[w]) for w in sorted(words & wanted)), label)
              for label, words in docs if words & wanted]
    return [label for _, label in sorted(scored, reverse=True)[:limit]]

def search(query):
    sections = [(code, ' '.join([STUDY[c['topic']]['title'], c['ask'], c['answer']]))
                for code, c in SECTIONS.items()]
    hits = ranked(query, sections, 3)
    for code in hits:
        show(code)
    # Search the full private collection too, even where no card matches.
    windows = []
    for key in CARDS:
        rows = captions(key)
        next_start = 0
        for i, (stamp, _) in enumerate(rows):
            at = seconds(stamp)
            if at < next_start:
                continue
            next_start = at + 36
            chunk = []
            for t, text in rows[i:i+100]:
                if seconds(t) >= at+55:
                    break
                chunk.append(text)
            passage = " ".join(chunk)
            windows.append(((key, stamp, passage), passage))
    matches = ranked(query, windows, 2)
    for key, stamp, text in matches:
        print("Local passage", key, CARDS[key]["title"], stamp, link(key, stamp))
        print(text)
    if not hits and not matches:
        print("No match. Use a course term or a section code.")

if __name__ == "__main__":
    args = sys.argv[1:]
    if args == ["check"]:
        found = [k for k in CARDS if captions(k)]
        print(len(SECTIONS), "sections,", len(found), "of", len(CARDS), "private video files available.")
        for k in found:
            print(k, "last caption starts at", captions(k)[-1][0])
    elif len(args) == 2 and args[0] == "section" and args[1].upper() in SECTIONS:
        show(args[1].upper())
    elif len(args) >= 2 and args[0] == "search":
        search(" ".join(args[1:]))
    else:
        raise SystemExit('Use check, section I04-4 or search "context window"')
