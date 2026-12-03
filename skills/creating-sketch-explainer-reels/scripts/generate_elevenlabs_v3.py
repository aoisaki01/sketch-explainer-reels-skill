#!/usr/bin/env python3
"""
Optional ElevenLabs v3 expressive TTS generator using inline English vocal tags:
[surprised], [laughs], [whispers], [excited], [serious].
Requires: ELEVENLABS_API_KEY environment variable.
"""

import argparse
import json
import os
import pathlib
import urllib.request


def main() -> None:
    parser = argparse.ArgumentParser(description="Generate expressive ElevenLabs v3 voice-over.")
    parser.add_argument("--text", required=True, help="Tagged script text (e.g. '[surprised] Halo! [laughs] ...')")
    parser.add_argument("--voice-id", default="TX3LPaxmHKxFdv7VOQHJ", help="ElevenLabs voice ID (default: Liam)")
    parser.add_argument("--output", default="public/audio/voiceover.mp3", help="Output MP3 path")
    args = parser.parse_args()

    api_key = os.environ.get("ELEVENLABS_API_KEY", "").strip()
    if not api_key:
        raise SystemExit("Please set the ELEVENLABS_API_KEY environment variable first.")

    out_path = pathlib.Path(args.output)
    out_path.parent.mkdir(parents=True, exist_ok=True)

    payload = {
        "text": args.text,
        "model_id": "eleven_v3",
        "voice_settings": {
            "stability": 0.0,  # Creative mode for maximum expressiveness in v3
            "similarity_boost": 0.75,
        },
    }
    url = f"https://api.elevenlabs.io/v1/text-to-speech/{args.voice_id}?output_format=mp3_44100_128"
    req = urllib.request.Request(
        url,
        data=json.dumps(payload).encode("utf-8"),
        headers={
            "xi-api-key": api_key,
            "Content-Type": "application/json",
            "Accept": "audio/mpeg",
        },
        method="POST",
    )
    with urllib.request.urlopen(req, timeout=120) as resp:
        out_path.write_bytes(resp.read())
    print(f"Saved ElevenLabs v3 voiceover -> {out_path} ({out_path.stat().st_size / 1024:.1f} KB)")


if __name__ == "__main__":
    main()
