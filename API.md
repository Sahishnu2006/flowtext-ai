# FlowText API contract

The app uses `sdk/flowtext.js` as its single API client. Set `EXPO_PUBLIC_FLOWTEXT_API_URL` to the HTTPS base URL of your deployed backend. Keep provider credentials on the backend; do not put them in the mobile app. The backend implementation lives in `backend/`.

## Routes

All routes accept `POST` JSON and return JSON. Validate input and enforce request limits, authentication, and rate limits on the server. Return errors as `{ "error": "message" }`.

| Route | Request | Suggested response |
| --- | --- | --- |
| `/v1/summarize` | `{ "text": "..." }` | `{ "summary": "..." }` |
| `/v1/flowchart` | `{ "text": "..." }` | `{ "flowchart": "..." }` or structured nodes and edges |
| `/v1/mindmap` | `{ "text": "..." }` | `{ "mindmap": "..." }` or structured branches |
| `/v1/flashcards` | `{ "text": "..." }` | `{ "flashcards": [{ "question": "...", "answer": "..." }] }` |
| `/v1/slides` | `{ "text": "..." }` | `{ "url": "https://..." }` or `{ "slides": [...] }` |
| `/v1/pdf` | `{ "text": "..." }` | `{ "url": "https://..." }` |
| `/v1/transcribe` | `{ "audio": "base64...", "mimeType": "audio/..." }` | `{ "text": "..." }` |

The voice screen records on iOS, Android, and web with `expo-audio`, then sends base64 audio to `/v1/transcribe`. PDF and slide routes return a downloadable `url`; the app opens that link from the result screen. PDF creation is local to the backend and does not require the AI provider key.

## Configure

For app configuration, copy `.env.example` to `.env` in the project root and set `EXPO_PUBLIC_FLOWTEXT_API_URL`. For backend configuration, follow `backend/README.md` and put `OPENAI_API_KEY` in `backend/.env` (or your hosting provider's secret settings). The backend source is included; it still needs dependencies installed, a provider key, and deployment before remote mobile requests can succeed.
