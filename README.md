# MailMind – AI Email Reply Assistant

MailMind is an AI-powered Chrome browser extension designed
to simplify email communication by generating relevant,
customizable email replies using a locally hosted large
language model (LLM).

The application integrates a browser extension with a
Python-based backend to provide an efficient and
privacy-conscious email drafting experience.

## Features

- AI-powered email reply generation
- Automatic detection of open Gmail messages
- Manual email input
- Professional, friendly, and concise reply tones
- Privacy mode for sensitive information redaction
- Direct insertion of generated replies into Gmail
- Locally hosted AI model

## Technologies Used

| Technology | Purpose |
|---|---|
| Python | Backend application logic |
| FastAPI | REST API and backend communication |
| Ollama | Local AI model hosting |
| Llama 3.2 | Natural language processing and reply generation |
| JavaScript | Browser extension functionality |
| HTML | User interface structure |
| CSS | User interface styling |
| Chrome Extension API | Browser and Gmail integration |
| Git and GitHub | Version control and collaboration |

## System Architecture

The application consists of three primary components:

1. Browser Extension
   - Provides the user interface.
   - Extracts email content from Gmail.
   - Sends requests to the backend.
   - Displays generated replies.

2. FastAPI Backend
   - Receives and processes email content.
   - Handles privacy protection.
   - Constructs prompts for the AI model.
   - Returns generated responses to the extension.

3. Ollama and Llama 3.2
   - Runs the language model locally.
   - Processes email content and instructions.
   - Generates context-appropriate email replies.

### Application Workflow

Browser Extension
        |
        v
FastAPI Backend
        |
        v
Ollama / Llama 3.2
        |
        v
FastAPI Backend
        |
        v
Generated Email Reply

## Project Structure

    MailMind/
    ├── backend/
    │   ├── main.py
    │   └── requirements.txt
    ├── extension/
    │   ├── manifest.json
    │   ├── popup.html
    │   ├── popup.css
    │   ├── popup.js
    │   └── content.js
    ├── .gitignore
    └── README.md

## Installation and Setup

### Prerequisites

- Python 3
- Google Chrome
- Ollama
- Git

### 1. Clone the Repository

    git clone https://github.com/Tymakaka9707/MailMInd.-.git
    cd MailMInd.-

### 2. Install the AI Model

Download Ollama from https://ollama.com/ and run:

    ollama pull llama3.2

Ensure Ollama is running before starting the backend.

### 3. Configure the Backend

    cd backend
    python3 -m venv venv
    source venv/bin/activate
    pip install -r requirements.txt

### 4. Start the Backend

    uvicorn main:app --reload

The backend will be available at:

    http://127.0.0.1:8000

### 5. Install the Chrome Extension

1. Open Google Chrome.
2. Navigate to chrome://extensions.
3. Enable Developer Mode.
4. Click Load Unpacked.
5. Select the extension folder from the project.

## How to Use

1. Start Ollama and the FastAPI backend.
2. Open an email in Gmail.
3. Open the MailMind browser extension.
4. Select your preferred reply tone.
5. Enable or disable privacy protection.
6. Click Draft Reply.
7. Review the generated response.
8. Open the Gmail reply box and insert the generated reply.
9. Review and send the email manually.

## Privacy and Security

MailMind uses a locally hosted language model rather than
relying on a third-party cloud AI service for generation.

Privacy mode provides basic redaction of email addresses
and phone numbers before processing. It does not guarantee
the removal of all sensitive information.

Users should review AI-generated responses before sending.

## Current Limitations

- Requires a locally running backend and Ollama installation.
- Automatic email detection is currently Gmail-specific.
- Gmail integration depends on the structure of its web interface.
- AI-generated responses may require manual corrections.

## Future Improvements

- Cloud-hosted backend for public accessibility
- Support for Yahoo Mail and Outlook
- Improved email context recognition
- Additional response customization options
- Improved privacy and security controls
- Chrome Web Store deployment

## Project Purpose

MailMind was developed as a computer science capstone
project to demonstrate the practical application of
artificial intelligence, natural language processing,
REST APIs, backend development, and browser extension
technologies in solving everyday communication challenges.
