# FlowText AI

FlowText AI is a cross-platform React Native interface for converting text into useful formats such as summaries, flowcharts, mind maps, PDFs, and presentations. The repository currently provides the app shell and navigation, with several conversion tools still represented by placeholder UI.

## Features

- Gradient-based home screen with a card for each tool
- Native stack navigation between the home screen and feature screens
- Mobile and web support through React Native, Expo, and React Native Web
- Feature placeholders for:
  - Voice to Text
  - Text to Flowchart
  - Text to PDF
  - Text to Mind Map
  - Text to PPT
  - Text to Summary

> **Current project status:** the UI is an early prototype. No AI API, speech recognition, text conversion, PDF/PPT generation, or file export is implemented yet. Several feature screens contain the same placeholder Voice to Text UI, and `screens/PPTScreen.js` is empty.

## UI and navigation

The app opens on `HomeScreen`, which displays the FlowText AI title and six feature cards. Tapping a card calls React Navigation's `navigation.navigate(...)` method with the route name configured in `App.js`.

All app headers are hidden in the stack navigator. The gradient background, typography, card layout, and text colors are defined locally in each screen's `StyleSheet`.

| Route | Card | Screen | Intended function | Current behavior |
| --- | --- | --- | --- | --- |
| `Home` | - | `screens/HomeScreen.js` | Main toolkit menu | Working navigation menu |
| `Voice` | Voice to Text | `screens/VoiceScreen.js` | Speech-to-text conversion | Placeholder microphone UI and editable text area |
| `Flowchart` | Text to Flowchart | `screens/FlowchartScreen.js` | Generate a flowchart from text | Shows the placeholder Voice to Text UI |
| `PDF` | Text to PDF | `screens/PDFScreen.js` | Generate a PDF document | Shows the placeholder Voice to Text UI |
| `MindMap` | Text to Mind Map | `screens/MindMapScreen.js` | Generate a mind map | Shows the placeholder Voice to Text UI |
| `PPT` | Text to PPT | `screens/PPTScreen.js` | Generate a PowerPoint presentation | File is empty; route has no rendered component |
| `Summary` | Text to Summary | `screens/SummaryScreen.js` | Summarize text | Shows the placeholder Voice to Text UI |

## Technology stack

- **React 19**
- **React Native**
- **React Native Web**
- **Expo / Expo Linear Gradient**
- **React Navigation Native Stack**
- **Expo Vector Icons**
- **TypeScript configuration for React**

## Getting started

### Prerequisites

- Node.js and npm
- Expo Go on a mobile device, or a modern browser

### Install dependencies

```bash
npm install
```

### Run the app

```bash
npx expo start
```

From the Expo command menu, choose:

- `w` to open the app in a web browser
- `a` to open it on an Android emulator
- `i` to open it on an iOS simulator
- A QR code to open it on a physical device with Expo Go

The project does not currently define npm scripts in `package.json`, so use the Expo CLI command above rather than `npm start`.

## Repository structure

```text
flowtext-ai/
|-- App.js
|-- SummaryScreen.js
|-- package.json
|-- package-lock.json
|-- tsconfig.json
`-- screens/
    |-- HomeScreen.js
    |-- VoiceScreen.js
    |-- FlowchartScreen.js
    |-- PDFScreen.js
    |-- MindMapScreen.js
    |-- PPTScreen.js
    `-- SummaryScreen.js
```

## File reference

### `App.js`

The application entry point:

- Imports React and React Navigation components.
- Creates a native stack navigator.
- Imports all feature screens.
- Registers the `Home`, `Voice`, `Flowchart`, `PDF`, `MindMap`, `PPT`, and `Summary` routes.
- Hides the navigation headers for all screens.
- Wraps the navigator in `NavigationContainer`.

### `screens/HomeScreen.js`

The main menu and primary UI screen:

- Displays the **FlowText AI** title and subtitle.
- Defines a data array containing each feature name, Ionicons icon, and destination route.
- Maps the array into animated touch targets using `TouchableOpacity`.
- Uses a blue-to-purple `LinearGradient`.
- Navigates to the selected route through `navigation.navigate(...)`.

### `screens/VoiceScreen.js`

The voice feature placeholder:

- Uses a blue-to-purple gradient.
- Displays a microphone emoji inside a circular container.
- Shows the text **Tap to start Recording**.
- Provides a multiline white `TextInput` for converted text.
- Does not currently request microphone permissions or perform speech recognition.

### `screens/FlowchartScreen.js`

A feature route that currently duplicates the Voice to Text placeholder implementation. Its exported component is also named `VoiceScreen`, rather than `FlowchartScreen`. It should be replaced with flowchart input controls and a flowchart renderer.

### `screens/PDFScreen.js`

A feature route that currently duplicates the Voice to Text placeholder implementation. Its exported component is named `VoiceScreen`, rather than `PDFScreen`. It should be replaced with text/PDF controls and PDF generation/export behavior.

### `screens/MindMapScreen.js`

A feature route that currently duplicates the Voice to Text placeholder implementation. Its exported component is named `VoiceScreen`, rather than `MindMapScreen`. It should be replaced with mind-map input and visualization logic.

### `screens/PPTScreen.js`

An empty file. The route imports this file from `App.js`, but React cannot render any UI until a valid React component is exported from it.

### `screens/SummaryScreen.js`

A feature route that currently duplicates the Voice to Text placeholder implementation. Its exported component is named `VoiceScreen`, rather than `SummaryScreen`. It should be replaced with source-text input and summary generation/output behavior.

### `SummaryScreen.js`

A second, unused copy of the Voice to Text placeholder at the repository root. `App.js` imports `screens/SummaryScreen.js`, so this top-level file is not active in the current route configuration. It can be removed or repurposed to avoid duplicate code.

### `package.json`

The npm dependency manifest:

- React Native and React/React DOM packages
- React Navigation packages
- Expo Linear Gradient and Vector Icons
- React Native Web and related rendering dependencies
- Safe area and native screen support
- React and TypeScript development types

It does not currently contain `scripts`, an Expo entry field, or an app configuration file.

### `package-lock.json`

The npm lockfile for reproducible installs. It records exact dependency versions and transitive packages used by the project.

### `tsconfig.json`

Extends Expo's recommended base TypeScript configuration and adds an empty local `compilerOptions` object. It is ready for future TypeScript-enabled source and will accept Expo's standard compiler defaults.

## Current implementation limitations

- Feature buttons route to screens but there is no conversion processing.
- No state is retained between screens.
- The Voice screen does not use `useState`, an audio API, or an AI/speech service.
- Flowchart, PDF, Mind Map, and Summary files are placeholders.
- The PPT screen is empty.
- No API keys or backend configuration are stored in the repository.
- No automated tests or lint scripts are configured.
- The package manifest lacks standard run scripts and Expo app metadata.

## Development notes

When implementing the tools, keep route and component names consistent, move shared UI such as the gradient container and text input into reusable components, and add explicit loading/error/empty states for network or conversion operations.
