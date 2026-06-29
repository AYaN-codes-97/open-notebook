from open_notebook.podcasts.turns import estimate_tts_calls, turns_for_segment


def test_turns_for_two_segment_short_podcast():
    assert turns_for_segment("short", 2) == 3
    assert turns_for_segment("medium", 2) == 3
    assert estimate_tts_calls(2) == 6


def test_turns_for_standard_podcast():
    assert turns_for_segment("short", 4) == 3
    assert turns_for_segment("medium", 4) == 6
    assert turns_for_segment("long", 4) == 10
