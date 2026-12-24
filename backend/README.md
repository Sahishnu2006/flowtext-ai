# FlowText API

Express API for the FlowText mobile app. OpenAI credentials stay on this server.

## Run locally

Install Node.js 20 or newer. From this directory:

```sh
npm install
cp .env.example .env
```

Put an OpenAI API key in `.env`, then start the service:

```sh
npm start
```

The health endpoint is `http://localhost:8787/health`. For a physical phone, set the app's `EXPO_PUBLIC_FLOWTEXT_API_URL` to the computer's LAN address, for example `http://192.168.1.20:8787`; localhost on a phone points to the phone itself. For a deployed app, use the public HTTPS URL of this backend.

## Deploy

Build the included Dockerfile with any Node-compatible container host. Configure `OPENAI_API_KEY` as a host secret and set `PUBLIC_BASE_URL` to the public HTTPS service URL. `PORT` can be supplied by the host. Keep persistent storage enabled if generated PDF/PPT files need to remain downloadable; files are cleaned up after 24 hours. Hosts with ephemeral storage can lose generated files on restart.

## Routes

- `GET /health`
- `POST /v1/summarize` `{ "text": "..." }`
- `POST /v1/flowchart` `{ "text": "..." }`
- `POST /v1/mindmap` `{ "text": "..." }`
- `POST /v1/flashcards` `{ "text": "..." }`
- `POST /v1/slides` `{ "text": "..." }`
- `POST /v1/pdf` `{ "text": "...", "title": "optional" }`
- `POST /v1/transcribe` `{ "audio": "base64...", "mimeType": "audio/mp4" }`
- `GET /files/:id` downloads generated PDF or PPTX output

AI routes return `{ "error": "..." }` for failures. `/v1/slides` creates and returns a PPTX URL. `/v1/pdf` creates and returns a PDF URL. The service limits text size, audio size, and request frequency. Add user authentication before exposing this service broadly; the included IP rate limit is not user authentication.
