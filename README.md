# FlowText AI

FlowText AI is an Expo React Native app for turning notes into summaries, flowcharts, mind maps, flashcards, PDF documents, and PowerPoint presentations. It can also record audio and request a transcript.

## Project layout

- `App.js` and `screens/` contain the mobile app and screens.
- `sdk/flowtext.js` is the mobile API client.
- `backend/` contains the Express API, OpenAI integration, and PDF/PPTX generation.
- `API.md` documents the app-to-backend contract.
- `eas.json` configures internal Android APK and production cloud build profiles.

## Requirements

- Node.js 20 or newer
- An OpenAI API key for AI conversions and transcription
- A public HTTPS backend URL for a remotely installed app

## Run the backend locally

In a terminal, go to `backend/`:

```sh
npm install
```

Copy `backend/.env.example` to `backend/.env`, add your provider key, and start the server:

```sh
npm start
```

Check `http://localhost:8787/health`. Generated PDF and PPTX files are stored under `backend/storage` and removed after 24 hours. For production, configure persistent storage with your hosting provider.

## Run the mobile app

At the project root:

```sh
npm install
```

Copy `.env.example` to `.env` and set `EXPO_PUBLIC_FLOWTEXT_API_URL`. On a physical phone, use the computer's LAN address for a local backend (for example `http://192.168.1.20:8787`), or use the deployed backend's HTTPS URL. `localhost` on a phone refers to the phone itself.

Start Expo:

```sh
npx expo start
```

Scan the QR code with Expo Go or use an EAS development/preview build. An installed release app needs a reachable HTTPS backend URL.

## Build an Android APK with EAS

Install the dependencies, sign in to an Expo account, and build the configured preview profile:

```sh
npx eas-cli login
npx eas-cli build --platform android --profile preview
```

EAS provides an APK link when the cloud build completes. Set `EXPO_PUBLIC_FLOWTEXT_API_URL` to the deployed backend URL before building the installable app.

## API and deployment

See [API.md](API.md) for endpoint shapes and [backend/README.md](backend/README.md) for backend deployment details. Keep `OPENAI_API_KEY` in backend host secrets only. The backend includes IP rate limiting; add user authentication before exposing a paid AI service broadly.

## Current limitations

This repository contains source and build configuration, not a deployed backend or prebuilt mobile binary. The backend and app need dependency installation, provider configuration, and deployment/build before remote users can use the AI features. No end-to-end run has been completed in this workspace.
