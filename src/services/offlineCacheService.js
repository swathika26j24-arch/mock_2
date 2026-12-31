import { getJsonItem, setJsonItem } from './localStorageService';
import { getAllSchemes, getDatasetMeta } from './schemeService';

export const SCHEMES_CACHE_KEY = '@kisora/schemes_cache';

export const DATA_SOURCE = {
  BUNDLED: 'bundled',
  CACHED: 'cached',
};

export async function loadCachedSchemesSnapshot() {
  const cached = await getJsonItem(SCHEMES_CACHE_KEY, null);
  if (
    !cached ||
    typeof cached !== 'object' ||
    !Array.isArray(cached.schemes) ||
    cached.schemes.length === 0
  ) {
    return null;
  }
  return {
    ...cached,
    source: DATA_SOURCE.CACHED,
  };
}

export async function saveSchemesCacheSnapshot(
  schemes = getAllSchemes(),
  meta = getDatasetMeta()
) {
  const snapshot = {
    version: meta?.version || '1.0.0-sample',
    source: DATA_SOURCE.CACHED,
    cachedAt: new Date().toISOString(),
    verificationDate: meta?.sampleVerificationDate || null,
    verificationStatus: meta?.verificationStatus || 'sample-unverified',
    isSampleData: Boolean(meta?.isSampleData),
    schemeCount: Array.isArray(schemes) ? schemes.length : 0,
    schemes: Array.isArray(schemes) ? schemes : [],
  };

  const ok = await setJsonItem(SCHEMES_CACHE_KEY, snapshot);
  return ok ? snapshot : null;
}

export async function hydrateOfflineCatalog() {
  const bundledSchemes = getAllSchemes();
  const bundledMeta = getDatasetMeta();
  const cached = await loadCachedSchemesSnapshot();

  // Always keep bundled schemes cached locally for consistent offline snapshot metadata
  if (!cached || cached.version !== bundledMeta.version || cached.schemeCount !== bundledSchemes.length) {
    const saved = await saveSchemesCacheSnapshot(bundledSchemes, bundledMeta);
    return {
      schemes: bundledSchemes,
      cacheMeta: {
        source: DATA_SOURCE.BUNDLED,
        isOfflineReady: true,
        cachedAt: saved?.cachedAt || new Date().toISOString(),
        verificationDate: bundledMeta.sampleVerificationDate || null,
        verificationStatus: bundledMeta.verificationStatus || 'sample-unverified',
        schemeCount: bundledSchemes.length,
        version: bundledMeta.version,
      },
    };
  }

  return {
    schemes: cached.schemes,
    cacheMeta: {
      source: DATA_SOURCE.CACHED,
      isOfflineReady: true,
      cachedAt: cached.cachedAt,
      verificationDate: cached.verificationDate || bundledMeta.sampleVerificationDate || null,
      verificationStatus: cached.verificationStatus || bundledMeta.verificationStatus || 'sample-unverified',
      schemeCount: cached.schemeCount || cached.schemes.length,
      version: cached.version,
    },
  };
}

export async function probeConnectivityAsync(timeoutMs = 2500) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch('https://www.india.gov.in', {
      method: 'HEAD',
      signal: controller.signal,
    });
    return {
      isOnline: Boolean(response),
      checkedAt: new Date().toISOString(),
    };
  } catch {
    return {
      isOnline: false,
      checkedAt: new Date().toISOString(),
    };
  } finally {
    clearTimeout(timer);
  }
}
