import re
import requests

from fastapi import FastAPI, HTTPException
from pydantic import BaseModel


app = FastAPI()


class EmailRequest(BaseModel):
    email_text: str
    privacy_mode: bool = True
    tone: str = "professional"


def redact_sensitive_information(text):

    # Redact email addresses
    text = re.sub(
        r"[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}",
        "[EMAIL REDACTED]",
        text
    )

    # Redact common US phone numbers
    text = re.sub(
        r"(?<!\d)(?:\+?1[-.\s]?)?"
        r"(?:\(?\d{3}\)?[-.\s]?)"
        r"\d{3}[-.\s]?\d{4}(?!\d)",
        "[PHONE REDACTED]",
        text
    )

    return text


@app.get("/")
def home():

    return {
        "message": "Email Reply Assistant backend is running!"
    }


@app.post("/generate-reply")
def generate_reply(request: EmailRequest):

    email = request.email_text.strip()

    if not email:
        raise HTTPException(
            status_code=400,
            detail="Email text is required."
        )

    # Apply privacy protection
    if request.privacy_mode:
        email = redact_sensitive_information(email)

    prompt = f"""
You are an email reply assistant.

Write a reply to the email below.

The requested tone is: {request.tone}

Tone instructions:
- Professional: polite, clear, and business-appropriate.
- Friendly: warm, approachable, and conversational.
- Concise: brief and direct while still being polite.

Rules:
- Do not invent facts.
- Do not invent dates or commitments.
- Do not mention that you are an AI.
- Return only the email reply.

Email:
{email}
"""

    try:

        response = requests.post(
            "http://localhost:11434/api/generate",
            json={
                "model": "llama3.2",
                "prompt": prompt,
                "stream": False
            },
            timeout=120
        )

        response.raise_for_status()

        result = response.json()

        reply = result.get("response", "").strip()

        if not reply:
            raise HTTPException(
                status_code=500,
                detail="The AI returned an empty response."
            )

        return {
            "reply": reply,
            "privacy_mode": request.privacy_mode
        }

    except requests.RequestException as error:

        raise HTTPException(
            status_code=502,
            detail="Could not connect to Ollama."
        ) from error