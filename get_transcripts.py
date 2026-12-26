"""Download captions for the 25 assigned videos to knowledge/transcripts/ for private study.

Setup: python3 -m pip install youtube-transcript-api
Run:   python3 get_transcripts.py
Existing files are kept. The folder is excluded from Git.
"""
import sys
import time
from interview import CARDS, KB

def stamp(value):
    hours, rest = divmod(int(value), 3600)
    minutes, secs = divmod(rest, 60)
    return f"{hours}:{minutes:02}:{secs:02}" if hours else f"{minutes}:{secs:02}"

def render(card, video, rows):
    lines = [card["title"], "Video ID: " + video, ""]
    lines += [f"[{stamp(start)}] {' '.join(text.split())}" for start, text in rows if text.strip()]
    return "\n".join(lines) + "\n"

def main(fetch, pause=1.5):
    folder = KB / "transcripts"
    folder.mkdir(parents=True, exist_ok=True)
    failed = []
    for key, card in CARDS.items():
        target = folder / (key + ".txt")
        if target.exists():
            print(key, "already present")
            continue
        video = card["source"].split("v=")[1].split("&")[0]
        try:
            text = render(card, video, fetch(video))
        except Exception as error:
            failed.append(key)
            print(key, "failed:", type(error).__name__)
            continue
        target.write_text(text, encoding="utf-8")
        print(key, card["title"])
        time.sleep(pause)
    print(len(CARDS) - len(failed), "of", len(CARDS), "transcripts available.")
    return failed

if __name__ == "__main__":
    try:
        from youtube_transcript_api import YouTubeTranscriptApi
    except ImportError:
        raise SystemExit("Run first: python3 -m pip install youtube-transcript-api")
    api = YouTubeTranscriptApi()
    if main(lambda video: [(row.start, row.text) for row in api.fetch(video, languages=["en"])]):
        sys.exit("Run the script again later for the videos that failed.")
