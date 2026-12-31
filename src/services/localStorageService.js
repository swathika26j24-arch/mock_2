import AsyncStorage from '@react-native-async-storage/async-storage';

/**
 * Low-level AsyncStorage helpers with safe JSON serialization and error handling.
 */

export async function getRawItem(key, fallback = null) {
  try {
    const value = await AsyncStorage.getItem(key);
    return value === null ? fallback : value;
  } catch {
    return fallback;
  }
}

export async function setRawItem(key, value) {
  try {
    await AsyncStorage.setItem(key, String(value));
    return true;
  } catch {
    return false;
  }
}

export async function removeStorageItem(key) {
  try {
    await AsyncStorage.removeItem(key);
    return true;
  } catch {
    return false;
  }
}

export async function getJsonItem(key, fallback = null) {
  try {
    const raw = await AsyncStorage.getItem(key);
    if (raw === null) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

export async function setJsonItem(key, value) {
  try {
    await AsyncStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

export async function multiGetRaw(keys) {
  try {
    const entries = await AsyncStorage.multiGet(keys);
    return entries.reduce((acc, [key, value]) => {
      acc[key] = value;
      return acc;
    }, {});
  } catch {
    return {};
  }
}

export async function removeStorageItems(keys) {
  try {
    await AsyncStorage.multiRemove(keys);
    return true;
  } catch {
    return false;
  }
}
