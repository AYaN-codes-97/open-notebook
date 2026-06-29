"""Runtime patches for the podcast-creator library (installed dependency)."""

from typing import Dict, List

from loguru import logger

from open_notebook.podcasts.turns import turns_for_segment

_PATCHED = False


def apply_podcast_creator_turns_patch() -> None:
    """Use configurable dialogue turns and rebind the LangGraph workflow."""
    global _PATCHED
    if _PATCHED:
        return

    from esperanto import AIFactory
    from langchain_core.runnables import RunnableConfig
    from langgraph.graph import END, START, StateGraph

    import podcast_creator.graph as graph_module
    import podcast_creator.nodes as nodes
    from podcast_creator.core import (
        Dialogue,
        clean_thinking_content,
        create_validated_transcript_parser,
        extract_text_content,
        get_transcript_prompter,
    )
    from podcast_creator.retry import create_retry_decorator, get_retry_config
    from podcast_creator.state import PodcastState

    async def generate_transcript_node(state: PodcastState, config: RunnableConfig) -> Dict:
        logger.info("Starting transcript generation")

        assert state.get("outline") is not None, "outline must be provided"
        assert state.get("speaker_profile") is not None, "speaker_profile must be provided"

        configurable = config.get("configurable", {})
        transcript_provider: str = configurable.get("transcript_provider", "openai")
        transcript_model_name: str = configurable.get("transcript_model", "gpt-4o-mini")
        transcript_config = configurable.get("transcript_config") or {}

        merged_config = {
            "max_tokens": 5000,
            "structured": {"type": "json"},
            **transcript_config,
        }
        transcript_model = AIFactory.create_language(
            transcript_provider,
            transcript_model_name,
            config=merged_config,
        ).to_langchain()

        speaker_profile = state["speaker_profile"]
        assert speaker_profile is not None, "speaker_profile must be provided"
        speaker_names = speaker_profile.get_speaker_names()
        validated_transcript_parser = create_validated_transcript_parser(speaker_names)

        retry_cfg = get_retry_config(configurable)
        llm_retry = create_retry_decorator(**retry_cfg)

        @llm_retry
        async def _invoke_and_parse(prompt_text: str):
            result = await transcript_model.ainvoke(prompt_text)
            content = extract_text_content(result.content)
            content = clean_thinking_content(content)
            return validated_transcript_parser.invoke(content)

        outline = state["outline"]
        assert outline is not None, "outline must be provided"
        num_segments = state.get("num_segments") or len(outline.segments)

        transcript: List[Dialogue] = []
        for i, segment in enumerate(outline.segments):
            logger.info(
                f"Generating transcript for segment {i + 1}/{len(outline.segments)}: {segment.name}"
            )

            is_final = i == len(outline.segments) - 1
            turns = turns_for_segment(segment.size, num_segments)
            logger.info(
                "Segment '{}' size={} -> {} dialogue lines (num_segments={})",
                segment.name,
                segment.size,
                turns,
                num_segments,
            )

            data = {
                "briefing": state["briefing"],
                "outline": outline,
                "context": state["content"],
                "segment": segment,
                "is_final": is_final,
                "turns": turns,
                "num_segments": num_segments,
                "speakers": speaker_profile.speakers,
                "speaker_names": speaker_names,
                "transcript": transcript,
                "language": state.get("language"),
            }

            transcript_prompt = get_transcript_prompter()
            transcript_prompt_rendered = transcript_prompt.render(data)
            result = await _invoke_and_parse(transcript_prompt_rendered)
            transcript.extend(result.transcript)

        logger.info(f"Generated transcript with {len(transcript)} dialogue segments")

        return {"transcript": transcript}

    nodes.generate_transcript_node = generate_transcript_node

    workflow = StateGraph(PodcastState)
    workflow.add_node("generate_outline", nodes.generate_outline_node)
    workflow.add_node("generate_transcript", nodes.generate_transcript_node)
    workflow.add_node("generate_all_audio", nodes.generate_all_audio_node)
    workflow.add_node("combine_audio", nodes.combine_audio_node)
    workflow.add_edge(START, "generate_outline")
    workflow.add_edge("generate_outline", "generate_transcript")
    workflow.add_conditional_edges(
        "generate_transcript", nodes.route_audio_generation, ["generate_all_audio"]
    )
    workflow.add_edge("generate_all_audio", "combine_audio")
    workflow.add_edge("combine_audio", END)

    graph_module.graph = workflow.compile()
    _PATCHED = True
    logger.debug("Applied podcast-creator turns patch for short podcasts")
