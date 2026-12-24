/**
 * FlowText mobile SDK. Keep provider credentials on your server and set
 * EXPO_PUBLIC_FLOWTEXT_API_URL to the deployed FlowText API base URL.
 */
const API_BASE_URL = (typeof process !== 'undefined' && process.env?.EXPO_PUBLIC_FLOWTEXT_API_URL) || '';

export class FlowTextError extends Error {
  constructor(message, status) {
    super(message);
    this.name = 'FlowTextError';
    this.status = status;
  }
}

async function post(path, body) {
  if (!API_BASE_URL) {
    throw new FlowTextError('FlowText API is not configured. Set EXPO_PUBLIC_FLOWTEXT_API_URL to your deployed API URL and restart the app.');
  }
  let response;
  try {
    response = await fetch(`${API_BASE_URL.replace(/\/$/, '')}${path}`, {
      method: 'POST',
      headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
  } catch (error) {
    throw new FlowTextError(`Could not reach the FlowText API. Check the server URL and network connection. ${error.message}`);
  }
  const payload = await response.json().catch(() => ({}));
  if (!response.ok) throw new FlowTextError(payload.error || payload.message || `FlowText API returned ${response.status}.`, response.status);
  return payload;
}

export const flowtext = {
  summarize: (text, options = {}) => post('/v1/summarize', { text, ...options }),
  flowchart: (text, options = {}) => post('/v1/flowchart', { text, ...options }),
  mindmap: (text, options = {}) => post('/v1/mindmap', { text, ...options }),
  flashcards: (text, options = {}) => post('/v1/flashcards', { text, ...options }),
  slides: (text, options = {}) => post('/v1/slides', { text, ...options }),
  pdf: (text, options = {}) => post('/v1/pdf', { text, ...options }),
  transcribe: (audio, options = {}) => post('/v1/transcribe', { audio, ...options }),
};

export const isApiConfigured = Boolean(API_BASE_URL);
