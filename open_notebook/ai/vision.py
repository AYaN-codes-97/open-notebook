import base64
import mimetypes
from pathlib import Path

from ai_prompter import Prompter
from langchain_core.messages import HumanMessage
from loguru import logger

from open_notebook.ai.provision import provision_langchain_model
from open_notebook.exceptions import ConfigurationError, InvalidInputError
from open_notebook.utils.error_classifier import classify_error
from open_notebook.utils.text_utils import clean_thinking_content, extract_text_content

ALLOWED_IMAGE_EXTENSIONS = {".jpg", ".jpeg", ".png", ".gif", ".webp", ".bmp"}


def is_image_path(file_path: str) -> bool:
    return Path(file_path).suffix.lower() in ALLOWED_IMAGE_EXTENSIONS


def _mime_type_for_path(file_path: Path) -> str:
    mime, _ = mimetypes.guess_type(file_path.name)
    if mime and mime.startswith("image/"):
        return mime
    suffix = file_path.suffix.lower()
    fallback = {
        ".jpg": "image/jpeg",
        ".jpeg": "image/jpeg",
        ".png": "image/png",
        ".gif": "image/gif",
        ".webp": "image/webp",
        ".bmp": "image/bmp",
    }
    return fallback.get(suffix, "image/jpeg")


async def describe_image(
    file_path: str,
    model_id: str | None = None,
) -> tuple[str, str]:
    path = Path(file_path)
    if not path.is_file():
        raise InvalidInputError(f"Image file not found: {file_path}")
    if path.suffix.lower() not in ALLOWED_IMAGE_EXTENSIONS:
        raise InvalidInputError(
            "Unsupported image format. Use JPEG, PNG, GIF, WebP, or BMP."
        )

    mime = _mime_type_for_path(path)
    image_b64 = base64.b64encode(path.read_bytes()).decode("utf-8")
    prompt = Prompter(prompt_template="image/describe").render(data={})

    try:
        model = await provision_langchain_model(
            prompt, model_id, "chat", max_tokens=2024
        )
        message = HumanMessage(
            content=[
                {"type": "text", "text": prompt},
                {
                    "type": "image_url",
                    "image_url": {"url": f"data:{mime};base64,{image_b64}"},
                },
            ]
        )
        response = await model.ainvoke([message])
        description = clean_thinking_content(extract_text_content(response.content))
        if not description.strip():
            raise ConfigurationError(
                "The vision model returned an empty description. "
                "Try a different chat model that supports images."
            )
        suggested_title = _suggested_title_from_description(description)
        return description.strip(), suggested_title
    except (InvalidInputError, ConfigurationError):
        raise
    except Exception as e:
        exc_class, message = classify_error(e)
        logger.exception(f"Image description failed: {e}")
        raise exc_class(message) from e


def _suggested_title_from_description(description: str) -> str:
    first_line = description.strip().split("\n", 1)[0].strip()
    if len(first_line) <= 80:
        return first_line
    truncated = first_line[:77].rstrip()
    return f"{truncated}..."
