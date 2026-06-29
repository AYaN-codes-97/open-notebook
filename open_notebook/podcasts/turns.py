"""Dialogue turn counts per outline segment size (controls TTS API calls)."""


def turns_for_segment(size: str, num_segments: int) -> int:
    """Return how many dialogue lines to generate for one outline segment.

    Short podcasts (2 segments) use fewer turns to stay within TTS quotas.
    Each dialogue line becomes one TTS API call.
    """
    if num_segments <= 2:
        return {"short": 3, "medium": 3, "long": 4}.get(size, 3)

    if size == "short":
        return 3
    if size == "medium":
        return 6
    return 10


def estimate_tts_calls(num_segments: int, *, assume_short_segments: bool = True) -> int:
    """Rough lower bound on TTS calls for a solo podcast."""
    turns = turns_for_segment("short" if assume_short_segments else "medium", num_segments)
    return num_segments * turns
