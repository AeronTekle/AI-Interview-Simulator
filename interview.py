"""Private source selection and transcript export. Python 3.9+, standard library."""
from datetime import datetime
import json
from pathlib import Path
import random
import re
import sys

ROOT = Path(__file__).resolve().parent
KB = ROOT / "knowledge"
CARDS = {v["id"]: v for v in json.loads((KB / "videos.json").read_text(encoding="utf-8"))}
ROUTES = [
    ("Expense policy", "K I04 I09 I05 I06"),
    ("Customer email", "I02 I03 I10 I19 I14"),
    ("Document search", "I07 I08 I09 I12 I20"),
    ("Supplier enquiries", "I01 I11 I13 I16 I15"),
    ("Invoice review", "K I17 I23 I21 I24"),
    ("Anomaly detection", "I02 I18 I22 I20 I24"),
]

# One Anthropic module per route, so that every interview also covers that course.
MODULES = {1: 4, 2: 5, 3: 3, 4: 1, 5: 2, 6: 6}
LONG = 20 * 60      # Longer videos are read in five-minute windows.
WINDOW = (60, 240)  # Seconds before and after a chosen point.
# Further points in Karpathy's lecture. One is added at random so that rounds differ.
KARPATHY = ["12:10", "1:00:29", "1:23:28", "2:10:12", "2:51:20", "3:03:50", "3:10:43", "3:15:32"]

def seconds(stamp):
    total = 0
    for part in stamp.split(":"):
        total = 60 * total + int(part)
    return total

def read_card(key):
    card = CARDS[key]
    print(json.dumps(card, ensure_ascii=False, indent=2))
    fp = KB / "transcripts" / (key + ".txt")
    if not fp.exists():
        print("Source mode: timestamped study notes.")
        return
    body = fp.read_text(encoding="utf-8")
    vid = card["source"].split("v=")[1].split("&")[0]
    if "Video ID: " + vid not in body.splitlines()[:5]:
        raise ValueError("Check caption ID for " + key)
    rows = [(seconds(m[1]), line) for line in body.splitlines()
            if (m := re.match(r"^\[([0-9:]+)\]", line))]
    if not rows:
        raise ValueError("No timestamped captions for " + key)
    points = [seconds(card["time"])]
    if rows[-1][0] > LONG:
        if key == "K":
            points.append(seconds(random.choice(KARPATHY)))
        excerpt = [line for at, line in rows
                   if any(p - WINDOW[0] <= at <= p + WINDOW[1] for p in points)]
    else:
        excerpt = [line for _, line in rows]
    if not excerpt:
        raise ValueError("No matching caption segment for " + key)
    print("Local captions\n" + "\n".join(excerpt))

def read_module(number):
    course = (KB / "course.md").read_text(encoding="utf-8")
    print("Anthropic module", re.search(rf"^{number}\. .+$", course, re.M)[0])

def save(src):
    folder = ROOT / "practice"
    folder.mkdir(exist_ok=True)
    src = Path(src).resolve()
    if src.parent != folder.resolve() or src.suffix != ".json":
        raise ValueError("Use a session JSON file in practice/")
    data = json.loads(src.read_text(encoding="utf-8"))
    def valid(x):
        return isinstance(x, str) and bool(x.strip())
    if not isinstance(data.get("complete"), bool) or not valid(data.get("feedback")):
        raise ValueError("Review and completion status are required")
    turns = data["turns"]
    if not isinstance(turns, list) or not turns or (data["complete"] and len(turns) < 3):
        raise ValueError("Check interview length")
    title = "Complete" if data["complete"] else "Partial"
    lines = ["# AI job interview", "Local project · " + title, data.get("opening", "")]
    for n, turn in enumerate(turns, 1):
        if not all(valid(turn.get(k)) for k in ("question", "answer")):
            raise ValueError("Missing question or answer")
        lines.extend([f"## Question {n}", turn["question"], "**Candidate**", turn["answer"]])
    lines.extend(["## Feedback", data["feedback"]])
    target = folder / datetime.now().strftime("Interview-%Y%m%d-%H%M%S-%f.md")
    with target.open("x", encoding="utf-8") as f:
        f.write("\n\n".join(lines) + "\n")
    print(target)

if __name__ == "__main__":
    args = sys.argv[1:]
    if args and args[0] == "round":
        number = int(args[1]) if len(args) > 1 else random.randint(1, len(ROUTES))
        if not 1 <= number <= len(ROUTES):
            raise SystemExit("Select a route from 1 to 6")
        topic, keys = ROUTES[number - 1]
        print(number, topic)
        for key in dict.fromkeys(["K"] + keys.split()):
            read_card(key)
        read_module(MODULES[number])
    elif len(args) == 2 and args[0] == "read":
        read_card(args[1].upper())
    elif len(args) == 2 and args[0] == "save":
        save(args[1])
    else:
        raise SystemExit("Use round [1-6], read ID or save practice/session.json")
