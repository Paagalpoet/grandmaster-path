#!/usr/bin/env python3
"""
Optional one-time generator for warm studio-grade offline MP3 voice clips
for all 15 Campaign Lessons and 16 Opening Lab introductions.

Usage (requires internet once + edge-tts):
  pip install edge-tts
  python3 tools/generate_voice_clips.py
Then: git add audio/ && git commit -m "Add studio lesson narration" && git push
"""
import asyncio
import json
import os
import re
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT_LESSONS = os.path.join(ROOT, "audio", "lessons")
OUT_OPENINGS = os.path.join(ROOT, "audio", "openings")
VOICE = "en-GB-RyanNeural"  # Warm British Grandmaster narrator (also try en-US-AndrewNeural)

async def main():
    try:
        import edge_tts
    except ImportError:
        print("Install edge-tts first: pip install edge-tts")
        sys.exit(1)

    os.makedirs(OUT_LESSONS, exist_ok=True)
    os.makedirs(OUT_OPENINGS, exist_ok=True)

    # Extract lessons & openings directly via Node.js
    js = (
        "import { CAMPAIGN_LESSONS, OPENING_LAB } from './src/curriculum.js';"
        "console.log(JSON.stringify({ "
        "lessons: CAMPAIGN_LESSONS.map(l => ({ id: l.id, text: l.title + '. ' + l.brief + ' Key takeaway: ' + l.takeaway })), "
        "openings: OPENING_LAB.map(o => ({ id: o.id, text: o.name + '. ' + o.plan })) "
        "}));"
    )
    raw = subprocess.check_output(["node", "--input-type=module", "-e", js], cwd=ROOT, text=True)
    data = json.loads(raw)

    for item in data["lessons"]:
        out_path = os.path.join(OUT_LESSONS, f"{item['id']}.mp3")
        print(f"Generating {out_path}...")
        await edge_tts.Communicate(item["text"], VOICE, rate="-4%").save(out_path)

    for item in data["openings"]:
        out_path = os.path.join(OUT_OPENINGS, f"{item['id']}.mp3")
        print(f"Generating {out_path}...")
        await edge_tts.Communicate(item["text"], VOICE, rate="-4%").save(out_path)

    print("Done! Commit audio/ and git push to bundle studio narration offline.")

if __name__ == "__main__":
    asyncio.run(main())
