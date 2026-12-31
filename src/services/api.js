import { APP_CONFIG } from '../constants';

function isAllowedApiUrl(urlString) {
  try {
    const parsed = new URL(urlString);
    if (parsed.protocol === 'https:') return true;
    // Allow plain HTTP only for local development loopback hosts
    const isLocalhost =
      parsed.hostname === 'localhost' || parsed.hostname === '127.0.0.1';
    return parsed.protocol === 'http:' && isLocalhost;
  } catch {
    return false;
  }
}

export async function apiRequest(endpoint, options = {}) {
  if (!APP_CONFIG.apiBaseUrl) {
    throw new Error('API base URL is not configured.');
  }

  const url = `${APP_CONFIG.apiBaseUrl}${endpoint}`;
  if (!isAllowedApiUrl(url)) {
    throw new Error('Insecure API URL blocked. HTTPS is required.');
  }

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
