"""Extract word-level timestamps from public/voiceover.mp3 and update src/data/sample-reel.json.

Supports:
  - Groq Whisper API (default, uses GROQ_API_KEY from env or .env)
  - Local faster-whisper (--engine faster-whisper)

Usage:
  python scripts/extract_captions.py
  python scripts/extract_captions.py --audio public/voiceover.mp3 --reel src/data/sample-reel.json
  python scripts/extract_captions.py --sync-scenes
"""

from __future__ import annotations

import argparse
import json
import os
import re
import sys
from pathlib import Path
from typing import Any

from dotenv import load_dotenv

DEFAULT_AUDIO_PATH = Path("public/voiceover.mp3")
DEFAULT_REEL_PATH = Path("src/data/sample-reel.json")

HIGHLIGHT_KEYWORDS = {
    "instagram",
    "three",
    "connections",
    "16",
    "words",
    "murdle",
    "murder",
    "mystery",
    "fermi",
    "exact",
    "answer",
    "challenge",
    "save",
}

WHISPER_PROMPT = (
    "Instead of wasting hours scrolling through Instagram, try these three fun brain games. "
    "Number one, Connections. Number two, Murdle. Number three, Fermi."
)


def normalize_token(word: str) -> str:
    """Return lowercase alphanumeric form for matching highlight keywords."""
    return re.sub(r"[^a-z0-9]", "", word.lower())


def is_highlight_word(word: str) -> bool:
    """Check whether a word should carry highlight=True."""
    return normalize_token(word) in HIGHLIGHT_KEYWORDS


def extract_with_groq(audio_path: Path, model: str) -> list[dict[str, Any]]:
    """Call Groq Whisper API with word-level timestamp granularity."""
    from groq import Groq

    api_key = os.getenv("GROQ_API_KEY")
    if not api_key:
        raise RuntimeError(
            "GROQ_API_KEY is not set. Add it to your environment or .env file, "
            "or run with --engine faster-whisper."
        )

    client = Groq(api_key=api_key)
    with audio_path.open("rb") as audio_file:
        transcription = client.audio.transcriptions.create(
            file=(audio_path.name, audio_file.read()),
            model=model,
            language="en",
            prompt=WHISPER_PROMPT,
            response_format="verbose_json",
            timestamp_granularities=["word", "segment"],
            temperature=0.0,
        )

    raw_words = getattr(transcription, "words", None)
    if raw_words is None and hasattr(transcription, "model_dump"):
        raw_words = transcription.model_dump().get("words", [])
    if not raw_words:
        raise RuntimeError("Groq Whisper returned no word-level timestamps.")

    captions: list[dict[str, Any]] = []
    for item in raw_words:
        word_text = (
            item.get("word") if isinstance(item, dict) else getattr(item, "word", "")
        ).strip()
        start = float(
            item.get("start") if isinstance(item, dict) else getattr(item, "start", 0.0)
        )
        end = float(
            item.get("end") if isinstance(item, dict) else getattr(item, "end", start + 0.2)
        )
        if not word_text:
            continue

        entry: dict[str, Any] = {
            "word": word_text,
            "start": round(start, 3),
            "end": round(max(end, start + 0.08), 3),
        }
        if is_highlight_word(word_text):
            entry["highlight"] = True
        captions.append(entry)

    return captions


def extract_with_faster_whisper(
    audio_path: Path, model_size: str
) -> list[dict[str, Any]]:
    """Extract word-level timestamps locally using faster-whisper."""
    from faster_whisper import WhisperModel

    model = WhisperModel(model_size, device="auto", compute_type="int8")
    segments, _ = model.transcribe(
        str(audio_path),
        language="en",
        initial_prompt=WHISPER_PROMPT,
        word_timestamps=True,
    )

    captions: list[dict[str, Any]] = []
    for segment in segments:
        for word in segment.words or []:
            word_text = word.word.strip()
            if not word_text:
                continue
            entry: dict[str, Any] = {
                "word": word_text,
                "start": round(float(word.start), 3),
                "end": round(max(float(word.end), float(word.start) + 0.08), 3),
            }
            if is_highlight_word(word_text):
                entry["highlight"] = True
            captions.append(entry)

    if not captions:
        raise RuntimeError("faster-whisper returned no word-level timestamps.")
    return captions


def sync_scenes_to_captions(
    scenes: list[dict[str, Any]], captions: list[dict[str, Any]]
) -> list[dict[str, Any]]:
    """Align scene boundaries to spoken transition anchors ('Number one', 'Number two', 'Number three', 'So next')."""
    if not scenes or not captions:
        return scenes

    def find_phrase_start(first_token: str, second_token: str | None = None) -> float | None:
        for idx, cap in enumerate(captions):
            if normalize_token(cap["word"]) == first_token:
                if second_token is None:
                    return float(cap["start"])
                if idx + 1 < len(captions) and normalize_token(captions[idx + 1]["word"]) == second_token:
                    return float(cap["start"])
        return None

    t1 = find_phrase_start("number", "one") or scenes[1]["start"]
    t2 = find_phrase_start("number", "two") or scenes[2]["start"]
    t3 = find_phrase_start("number", "three") or scenes[3]["start"]
    t4 = find_phrase_start("so", "next") or find_phrase_start("challenge") or scenes[4]["start"]
    t_end = round(float(captions[-1]["end"]) + 0.6, 2)

    if len(scenes) >= 5:
        boundaries = [0.0, t1, t2, t3, t4, t_end]
        for idx, scene in enumerate(scenes[:5]):
            scene["start"] = round(boundaries[idx], 2)
            scene["end"] = round(max(boundaries[idx + 1], boundaries[idx] + 0.5), 2)

    return scenes


def main() -> int:
    load_dotenv()

    parser = argparse.ArgumentParser(
        description="Extract word-level timestamps from voiceover audio into Remotion reel JSON."
    )
    parser.add_argument(
        "--audio",
        type=Path,
        default=DEFAULT_AUDIO_PATH,
        help="Path to input voiceover MP3/WAV file (default: public/voiceover.mp3)",
    )
    parser.add_argument(
        "--reel",
        type=Path,
        default=DEFAULT_REEL_PATH,
        help="Path to Remotion reel JSON config (default: src/data/sample-reel.json)",
    )
    parser.add_argument(
        "--engine",
        choices=("groq", "faster-whisper"),
        default="groq",
        help="Transcription backend (default: groq)",
    )
    parser.add_argument(
        "--model",
        default=None,
        help="Model name (default: whisper-large-v3-turbo for groq, base for faster-whisper)",
    )
    parser.add_argument(
        "--sync-scenes",
        action="store_true",
        help="Also adjust scene start/end timestamps to match spoken transition phrases",
    )
    args = parser.parse_args()

    if not args.audio.exists():
        print(f"Error: audio file not found: {args.audio}", file=sys.stderr)
        return 1
    if not args.reel.exists():
        print(f"Error: reel JSON not found: {args.reel}", file=sys.stderr)
        return 1

    if args.engine == "groq":
        model_name = args.model or "whisper-large-v3-turbo"
        captions = extract_with_groq(args.audio, model_name)
    else:
        model_name = args.model or "base"
        captions = extract_with_faster_whisper(args.audio, model_name)

    reel_data = json.loads(args.reel.read_text(encoding="utf-8"))
    reel_data["audioFile"] = args.audio.relative_to(Path("public")).as_posix() if args.audio.is_relative_to(Path("public")) else args.audio.name
    reel_data["captions"] = captions

    if args.sync_scenes and isinstance(reel_data.get("scenes"), list):
        reel_data["scenes"] = sync_scenes_to_captions(reel_data["scenes"], captions)

    args.reel.write_text(json.dumps(reel_data, indent=2) + "\n", encoding="utf-8")
    print(
        f"Updated {args.reel} with {len(captions)} word-level captions "
        f"(last word ends at {captions[-1]['end']}s)."
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

