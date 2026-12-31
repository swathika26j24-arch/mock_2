import { Linking } from 'react-native';

/**
 * Security helper to validate external URLs before handing them to Linking.openURL.
 * Restricts links to HTTPS on trusted government domains by default.
 */

export const TRUSTED_GOV_DOMAIN_SUFFIXES = ['.gov.in', '.nic.in'];
export const TRUSTED_GOV_DOMAINS = ['gov.in', 'nic.in'];

export function isTrustedGovHostname(hostname) {
  if (typeof hostname !== 'string') return false;
  const host = hostname.trim().toLowerCase().replace(/\.$/, '');
  if (!host) return false;
  if (TRUSTED_GOV_DOMAINS.includes(host)) return true;
  return TRUSTED_GOV_DOMAIN_SUFFIXES.some((suffix) => host.endsWith(suffix));
}

export function validateExternalUrl(rawUrl, { requireGovDomain = true } = {}) {
  if (typeof rawUrl !== 'string') {
    return { valid: false, reason: 'invalid-type', url: null };
  }

  const trimmed = rawUrl.trim();
  if (!trimmed) {
    return { valid: false, reason: 'empty', url: null };
  }

  let parsed;
  try {
    parsed = new URL(trimmed);
  } catch {
    return { valid: false, reason: 'malformed', url: null };
  }

  if (parsed.protocol !== 'https:') {
    return { valid: false, reason: 'insecure-protocol', url: null };
  }

  if (parsed.username || parsed.password) {
    return { valid: false, reason: 'embedded-credentials', url: null };
  }

  if (requireGovDomain && !isTrustedGovHostname(parsed.hostname)) {
    return { valid: false, reason: 'untrusted-domain', url: null };
  }

  return { valid: true, reason: null, url: parsed.toString() };
}

export async function openSafeExternalUrl(rawUrl, options = {}) {
  const validation = validateExternalUrl(rawUrl, options);
  if (!validation.valid) {
    return { ok: false, reason: validation.reason };
  }

  try {
    const supported = await Linking.canOpenURL(validation.url);
    if (!supported) {
      return { ok: false, reason: 'unsupported' };
    }
    await Linking.openURL(validation.url);
    return { ok: true, reason: null, url: validation.url };
  } catch {
    return { ok: false, reason: 'open-failed' };
  }
}
