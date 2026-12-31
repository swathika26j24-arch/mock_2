import { APP_CONFIG } from '../constants';

export async function apiRequest(endpoint, options = {}) {
  if (!APP_CONFIG.apiBaseUrl) {
    throw new Error('API base URL is not configured.');
  }

  const url = `${APP_CONFIG.apiBaseUrl}${endpoint}`;
  const response = await fetch(url, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    ...options,
  });

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }

  return response.json();
}
