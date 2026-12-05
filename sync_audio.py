"""Transcribe public/voiceover.mp3 with word-level timestamps and sync src/data/sample-reel.json.

Uses Groq Whisper API if GROQ_API_KEY is present in environment/.env; otherwise
installs (if missing) and runs faster-whisper on CPU (int8) with word_timestamps=True.
Computes exact audio duration and aligns all 5 scene boundaries and caption highlights.
"""

from __future__ import annotations

import json
import os
import re
import subprocess
import sys
from pathlib import Path
from typing import Any

from dotenv import load_dotenv

AUDIO_PATH = Path("public/voiceover.mp3")
REEL_JSON_PATH = Path("src/data/sample-reel.json")

HIGHLIGHT_KEYWORDS = {
    "instagram",
    "three",
    "3",
    "connections",
    "connection",
    "16",
    "sixteen",
    "murdle",
    "murder",
    "fermi",
    "exact",
    "challenge",
    "save",
}

WHISPER_PROMPT = (
    "Instead of wasting hours scrolling through Instagram, try these three fun brain games. "
    "Number one, Connections. You get 16 words, and your job is to find four groups of related words. "
    "Sounds easy, but it's surprisingly tricky. "
    "Number two, Murdle. It's a mini murder mystery where you use clues to figure out who did it, where, and how. "
    "Number three, Fermi. You get random questions, and you don't need the exact answer. Just get as close as possible. "
    "So next time you're bored, challenge your brain instead of endlessly scrolling. And save this video for later."
)


def normalize_token(word: str) -> str:
    return re.sub(r"[^a-z0-9]", "", word.lower())


def is_highlight_word(word: str) -> bool:
    return normalize_token(word) in HIGHLIGHT_KEYWORDS


def ensure_faster_whisper() -> None:
    try:
        import faster_whisper  # noqa: F401
    except ImportError:
        print("Installing faster-whisper via pip...")
        subprocess.check_call(
            [sys.executable, "-m", "pip", "install", "--quiet", "faster-whisper"]
        )


def get_mp3_duration_seconds(audio_path: Path) -> float:
    """Measure exact MP3 duration via PyAV (bundled with faster-whisper) or frame scan fallback."""
    try:
        import av

        with av.open(str(audio_path)) as container:
            if container.duration is not None:
                return float(container.duration) / float(av.time_base)
            for stream in container.streams.audio:
                if stream.duration is not None and stream.time_base is not None:
                    return float(stream.duration * stream.time_base)
    except Exception:
        pass

    data = audio_path.read_bytes()
    idx = 0
    if data[:3] == b"ID3":
        tag_size = (
            ((data[6] & 0x7F) << 21)
            | ((data[7] & 0x7F) << 14)
            | ((data[8] & 0x7F) << 7)
            | (data[9] & 0x7F)
        )
        idx = 10 + tag_size

    bitrates_v1 = [0, 32, 40, 48, 56, 64, 80, 96, 112, 128, 160, 192, 224, 256, 320, 0]
    bitrates_v2 = [0, 8, 16, 24, 32, 40, 48, 56, 64, 80, 96, 112, 128, 144, 160, 0]
    sr_v1 = [44100, 48000, 32000, 0]
    sr_v2 = [22050, 24000, 16000, 0]
    sr_v25 = [11025, 12000, 8000, 0]

    duration = 0.0
    while idx + 4 < len(data):
        if data[idx] == 0xFF and (data[idx + 1] & 0xE0) == 0xE0:
            ver = (data[idx + 1] >> 3) & 3
            layer = (data[idx + 1] >> 1) & 3
            br_idx = (data[idx + 2] >> 4) & 15
            sr_idx = (data[idx + 2] >> 2) & 3
            pad = (data[idx + 2] >> 1) & 1
            if layer == 1 and br_idx not in (0, 15) and sr_idx != 3 and ver != 1:
                if ver == 3:
                    br = bitrates_v1[br_idx] * 1000
                    sr = sr_v1[sr_idx]
                    spf = 1152
                    flen = (144 * br // sr) + pad
                else:
                    br = bitrates_v2[br_idx] * 1000
                    sr = (sr_v2 if ver == 2 else sr_v25)[sr_idx]
                    spf = 576
                    flen = (72 * br // sr) + pad
                if flen > 0:
                    duration += spf / sr
                    idx += flen
                    continue
        idx += 1
    return duration


def transcribe_with_groq(audio_path: Path) -> tuple[list[dict[str, Any]], float]:
    from groq import Groq

    client = Groq(api_key=os.environ["GROQ_API_KEY"])
    with audio_path.open("rb") as f:
        result = client.audio.transcriptions.create(
            file=(audio_path.name, f.read()),
            model="whisper-large-v3-turbo",
            language="en",
            prompt=WHISPER_PROMPT,
            response_format="verbose_json",
            timestamp_granularities=["word", "segment"],
            temperature=0.0,
        )

    raw_words = getattr(result, "words", None)
    if raw_words is None and hasattr(result, "model_dump"):
        raw_words = result.model_dump().get("words", [])
    duration = float(getattr(result, "duration", 0.0) or 0.0)
    if duration <= 0.0:
        duration = get_mp3_duration_seconds(audio_path)

    captions: list[dict[str, Any]] = []
    for item in raw_words or []:
        word_text = (
            item.get("word") if isinstance(item, dict) else getattr(item, "word", "")
        ).strip()
        start = float(
            item.get("start") if isinstance(item, dict) else getattr(item, "start", 0.0)
        )
        end = float(
            item.get("end") if isinstance(item, dict) else getattr(item, "end", start + 0.1)
        )
        if not word_text:
            continue
        entry: dict[str, Any] = {
            "word": word_text,
            "start": round(start, 3),
            "end": round(max(end, start + 0.05), 3),
        }
        if is_highlight_word(word_text):
            entry["highlight"] = True
        captions.append(entry)

    return captions, round(duration, 3)


def decode_audio_16k_mono(audio_path: Path) -> tuple[Any, float]:
    """Decode audio to 16kHz mono float32 numpy array using PyAV (av>=11 compatible)."""
    import av
    import numpy as np

    with av.open(str(audio_path)) as container:
        resampler = av.AudioResampler(format="fltp", layout="mono", rate=16000)
        chunks = []
        for frame in container.decode(audio=0):
            for resampled in resampler.resample(frame):
                chunks.append(resampled.to_ndarray()[0])
        for resampled in resampler.resample(None):
            chunks.append(resampled.to_ndarray()[0])

        audio_array = (
            np.concatenate(chunks).astype(np.float32)
            if chunks
            else np.zeros(0, dtype=np.float32)
        )
        duration = (
            float(container.duration) / float(av.time_base)
            if container.duration is not None
            else len(audio_array) / 16000.0
        )
        return audio_array, duration


def transcribe_with_faster_whisper(
    audio_path: Path,
) -> tuple[list[dict[str, Any]], float]:
    ensure_faster_whisper()
    from faster_whisper import WhisperModel

    audio_array, measured_duration = decode_audio_16k_mono(audio_path)
    model = WhisperModel("base.en", device="cpu", compute_type="int8")
    segments, info = model.transcribe(
        audio_array,
        language="en",
        initial_prompt=WHISPER_PROMPT,
        word_timestamps=True,
    )

    captions: list[dict[str, Any]] = []
    for segment in segments:
        for w in segment.words or []:
            word_text = w.word.strip()
            if not word_text:
                continue
            start = float(w.start)
            end = max(float(w.end), start + 0.05)
            entry: dict[str, Any] = {
                "word": word_text,
                "start": round(start, 3),
                "end": round(end, 3),
            }
            if is_highlight_word(word_text):
                entry["highlight"] = True
            captions.append(entry)

    info_duration = float(getattr(info, "duration", 0.0) or 0.0)
    duration = measured_duration if measured_duration > 0 else info_duration
    return captions, round(duration, 3)


def find_first_match(
    captions: list[dict[str, Any]],
    candidates: list[tuple[str, ...]],
    min_time: float = 0.0,
) -> float | None:
    tokens = [normalize_token(c["word"]) for c in captions]
    for phrase in candidates:
        n = len(phrase)
        for i in range(len(tokens) - n + 1):
            if float(captions[i]["start"]) < min_time:
                continue
            if tuple(tokens[i : i + n]) == phrase:
                return float(captions[i]["start"])
    return None


def compute_scene_boundaries(
    captions: list[dict[str, Any]], audio_duration: float
) -> list[tuple[float, float]]:
    # Scene 2: "Number one" / "Connections"
    s2 = find_first_match(
        captions,
        [("number", "one"), ("number", "1"), ("connections",), ("connection",)],
        min_time=1.5,
    )
    # Scene 3: "Number two" / "Murdle"
    s3 = find_first_match(
        captions,
        [("number", "two"), ("number", "2"), ("murdle",), ("murder", "mystery")],
        min_time=(s2 or 3.0) + 2.0,
    )
    # Scene 4: "Number three" / "Fermi"
    s4 = find_first_match(
        captions,
        [("number", "three"), ("number", "3"), ("fermi",), ("random", "questions")],
        min_time=(s3 or 10.0) + 2.0,
    )
    # Scene 5: "So next time" / "next time"
    s5 = find_first_match(
        captions,
        [
            ("so", "next", "time"),
            ("next", "time"),
            ("so", "next"),
            ("challenge", "your", "brain"),
        ],
        min_time=(s4 or 18.0) + 2.0,
    )

    if s2 is None or s3 is None or s4 is None or s5 is None:
        raise RuntimeError(
            f"Could not locate all scene anchor phrases in transcript: "
            f"s2={s2}, s3={s3}, s4={s4}, s5={s5}"
        )

    end_time = round(max(audio_duration, float(captions[-1]["end"])), 3)
    return [
        (0.0, round(s2, 3)),
        (round(s2, 3), round(s3, 3)),
        (round(s3, 3), round(s4, 3)),
        (round(s4, 3), round(s5, 3)),
        (round(s5, 3), end_time),
    ]


def main() -> int:
    load_dotenv()

    if not AUDIO_PATH.exists():
        print(f"Error: {AUDIO_PATH} not found.", file=sys.stderr)
        return 1
    if not REEL_JSON_PATH.exists():
        print(f"Error: {REEL_JSON_PATH} not found.", file=sys.stderr)
        return 1

    if os.getenv("GROQ_API_KEY"):
        print("Using Groq Whisper API (GROQ_API_KEY detected)...")
        captions, audio_duration = transcribe_with_groq(AUDIO_PATH)
    else:
        print("Using faster-whisper on CPU (int8)...")
        captions, audio_duration = transcribe_with_faster_whisper(AUDIO_PATH)

    if not captions:
        print("Error: No words transcribed.", file=sys.stderr)
        return 1

    boundaries = compute_scene_boundaries(captions, audio_duration)

    reel_data = json.loads(REEL_JSON_PATH.read_text(encoding="utf-8"))
    reel_data["audioFile"] = "voiceover.mp3"
    reel_data["audioDuration"] = audio_duration
    reel_data["captions"] = captions

    scenes = reel_data.get("scenes", [])
    for idx, scene in enumerate(scenes[:5]):
        scene["start"], scene["end"] = boundaries[idx]

    REEL_JSON_PATH.write_text(
        json.dumps(reel_data, indent=2) + "\n", encoding="utf-8"
    )

    print(f"Audio duration: {audio_duration:.3f}s")
    print(f"Transcribed words: {len(captions)}")
    print("Scene boundaries:")
    for idx, (st, en) in enumerate(boundaries, start=1):
        print(f"  Scene {idx}: {st:.3f}s -> {en:.3f}s ({en - st:.3f}s)")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

