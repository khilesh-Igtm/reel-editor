"""Transcribe public/voiceover.mp3 with word-level timestamps and sync src/data/sample-reel.json.

Uses Groq Whisper API if GROQ_API_KEY is present in environment/.env; otherwise
installs (if missing) and runs faster-whisper on CPU (int8) with word_timestamps=True
decoded via PyAV for av>=11 compatibility.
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
    "bizarre",
    "real",
    "zoomquilt",
    "endlessly",
    "zoom",
    "calligrapher",
    "ai",
    "handwriting",
    "library",
    "babel",
    "combination",
    "blew",
    "mind",
}

WHISPER_PROMPT = "Zoomquilt, Calligrapher AI, Library of Babel, bizarre websites, handwriting."


def normalize_token(word: str) -> str:
    return re.sub(r"[^a-z0-9]", "", word.lower())


def censor_profanity(word: str) -> str:
    """Censor profanity in on-screen captions as f**king while preserving punctuation."""
    return re.sub(
        r"\bfuck(?:ing|in'?)\b",
        "f**king",
        word,
        flags=re.IGNORECASE,
    )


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
    _, measured_duration = decode_audio_16k_mono(audio_path)
    duration = float(getattr(result, "duration", 0.0) or 0.0) or measured_duration

    captions: list[dict[str, Any]] = []
    for item in raw_words or []:
        raw_text = (
            item.get("word") if isinstance(item, dict) else getattr(item, "word", "")
        ).strip()
        if not raw_text:
            continue
        word_text = censor_profanity(raw_text)
        start = float(
            item.get("start") if isinstance(item, dict) else getattr(item, "start", 0.0)
        )
        end = float(
            item.get("end") if isinstance(item, dict) else getattr(item, "end", start + 0.1)
        )
        entry: dict[str, Any] = {
            "word": word_text,
            "start": round(start, 3),
            "end": round(max(end, start + 0.05), 3),
        }
        if is_highlight_word(word_text):
            entry["highlight"] = True
        captions.append(entry)

    return captions, round(duration, 3)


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
        condition_on_previous_text=False,
        vad_filter=False,
    )

    captions: list[dict[str, Any]] = []
    for segment in segments:
        for w in segment.words or []:
            raw_text = w.word.strip()
            if not raw_text:
                continue
            word_text = censor_profanity(raw_text)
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
    # Scene 2 (Zoomquilt): "Number one / 1, Zoomquilt..."
    s2 = find_first_match(
        captions,
        [
            ("number", "one"),
            ("number", "1"),
            ("1",),
            ("zoomquilt",),
            ("zoom", "quilt"),
        ],
        min_time=1.6,
    )
    # Scene 3 (Calligrapher AI): "Number two / 2, Calligrapher AI..."
    s3 = find_first_match(
        captions,
        [
            ("number", "two"),
            ("number", "2"),
            ("2",),
            ("calligrapher", "ai"),
            ("calligrapher",),
        ],
        min_time=(s2 or 3.5) + 2.5,
    )
    # Scene 4 (Library of Babel): "Number three / 3, Library of Babel..."
    s4 = find_first_match(
        captions,
        [
            ("number", "three"),
            ("number", "3"),
            ("3",),
            ("library", "of", "babel"),
            ("library",),
        ],
        min_time=(s3 or 10.0) + 2.5,
    )
    # Scene 5 (CTA): "Which website blew your mind the most?"
    s5 = find_first_match(
        captions,
        [
            ("which", "website"),
            ("blew", "your"),
            ("mind",),
        ],
        min_time=(s4 or 18.0) + 2.5,
    )

    if s2 is None or s3 is None or s4 is None or s5 is None:
        raise RuntimeError(
            f"Could not locate all scene anchor phrases in transcript: "
            f"s2={s2}, s3={s3}, s4={s4}, s5={s5}"
        )

    end_time = round(audio_duration, 3)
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

    scene_templates = [
        {
            "id": "scene-1-bizarre-hook",
            "layout": "bizarre-hook",
            "title": "HOW DO THESE WEBSITES EXIST?!",
            "subtitle": "[3] BIZARRE WEBSITES",
            "cameraZoom": "none",
            "expression": "shocked",
        },
        {
            "id": "scene-2-zoomquilt",
            "layout": "editorial-zoomquilt",
            "title": "zoomquilt.org",
            "subtitle": "Infinite Zoom • Living Painting",
            "badge": "#1 Zoomquilt",
            "mediaUrl": "clips/Zoomquilt.mp4",
            "cameraZoom": "none",
            "expression": "shocked",
        },
        {
            "id": "scene-3-calligrapher",
            "layout": "editorial-calligrapher",
            "title": "calligrapher.ai",
            "subtitle": "Text to Handwriting • Custom Style",
            "badge": "#2 Calligrapher AI",
            "mediaUrl": "clips/CalligrapherAI.mp4",
            "cameraZoom": "none",
            "expression": "explaining",
        },
        {
            "id": "scene-4-babel",
            "layout": "editorial-babel",
            "title": "libraryofbabel.info",
            "subtitle": "3,200-Char Pages • Infinite Library",
            "badge": "#3 Library of Babel",
            "mediaUrl": "clips/Library.mp4",
            "cameraZoom": "none",
            "expression": "confident",
        },
        {
            "id": "scene-5-bizarre-cta",
            "layout": "bizarre-cta",
            "title": "COMMENT 1, 2 OR 3",
            "subtitle": "Which website blew your mind the most?",
            "cameraZoom": "none",
            "expression": "confident",
        },
    ]

    scenes = []
    for idx, tpl in enumerate(scene_templates):
        st, en = boundaries[idx]
        scenes.append({**tpl, "start": st, "end": en})

    reel_data = {
        "theme": "editorial",
        "audioFile": "voiceover.mp3",
        "audioDuration": audio_duration,
        "captions": captions,
        "scenes": scenes,
    }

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
