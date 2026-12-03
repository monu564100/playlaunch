from __future__ import annotations

import os
from typing import Optional


def get_provider() -> str:
    return (os.getenv("LLM_PROVIDER") or "gemini").strip().lower()


def is_llm_configured() -> bool:
    provider = get_provider()
    key_map = {
        "gemini": "GEMINI_API_KEY",
        "anthropic": "ANTHROPIC_API_KEY",
        "openai": "OPENAI_API_KEY",
    }
    key_name = key_map.get(provider, "GEMINI_API_KEY")
    return bool((os.getenv(key_name) or "").strip())


def generate_text(
    system_prompt: str,
    user_prompt: str,
    temperature: float = 0.4,
    max_tokens: int = 3600,
) -> Optional[str]:
    provider = get_provider()

    if provider == "gemini":
        api_key = (os.getenv("GEMINI_API_KEY") or "").strip()
        if not api_key:
            return None
        from google import genai
        from google.genai import types

        model_name = os.getenv("GEMINI_MODEL") or "gemini-2.5-flash"
        client = genai.Client(api_key=api_key)
        resp = client.models.generate_content(
            model=model_name,
            contents=user_prompt,
            config=types.GenerateContentConfig(
                system_instruction=system_prompt,
                temperature=temperature,
                max_output_tokens=max_tokens,
            ),
        )
        return (resp.text or "").strip()

    if provider == "anthropic":
        api_key = (os.getenv("ANTHROPIC_API_KEY") or "").strip()
        if not api_key:
            return None
        import anthropic

        model_name = os.getenv("ANTHROPIC_MODEL") or "claude-3-5-sonnet-latest"
        client = anthropic.Anthropic(api_key=api_key)
        msg = client.messages.create(
            model=model_name,
            max_tokens=max_tokens,
            temperature=temperature,
            system=system_prompt,
            messages=[{"role": "user", "content": user_prompt}],
        )
        parts = [b.text for b in msg.content if getattr(b, "type", "") == "text"]
        return "\n".join(parts).strip()

    if provider == "openai":
        api_key = (os.getenv("OPENAI_API_KEY") or "").strip()
        if not api_key:
            return None
        from openai import OpenAI

        model_name = os.getenv("OPENAI_MODEL") or "gpt-4o-mini"
        client = OpenAI(api_key=api_key)
        resp = client.chat.completions.create(
            model=model_name,
            temperature=temperature,
            max_tokens=max_tokens,
            messages=[
                {"role": "system", "content": system_prompt},
                {"role": "user", "content": user_prompt},
            ],
        )
        return (resp.choices[0].message.content or "").strip()

    raise ValueError(f"Unsupported LLM_PROVIDER='{provider}'. Use gemini|anthropic|openai.")
