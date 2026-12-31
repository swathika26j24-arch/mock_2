import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
export const ROOT = path.resolve(__dirname, '..', '..');

export function readProjectFile(relPath) {
  return fs.readFileSync(path.join(ROOT, relPath), 'utf8');
}

export function listJsFiles(dirRelPath) {
  const results = [];
  const startDir = path.join(ROOT, dirRelPath);
  function walk(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (entry.name === 'node_modules' || entry.name === '.git' || entry.name === '.expo') {
        continue;
      }
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (entry.name.endsWith('.js')) results.push(full);
    }
  }
  walk(startDir);
  return results;
}

/**
 * Evaluates a pure JS ES module file with extensionless imports replaced by
 * explicit mocked/injected dependencies so tests run in plain Node without extra packages.
 */
export function loadModuleWithMocks(relPath, depMap = {}) {
  let src = readProjectFile(relPath);
  src = src.replace(/import\s+[\s\S]*?\s+from\s+['"][^'"]+['"];\s*/g, '');

  const exportNames = [];
  src = src.replace(
    /export\s+(async\s+)?function\s+([A-Za-z0-9_]+)/g,
    (_, asyncKw = '', name) => {
      exportNames.push(name);
      return `${asyncKw}function ${name}`;
    }
  );
  src = src.replace(
    /export\s+const\s+([A-Za-z0-9_]+)\s*=/g,
    (_, name) => {
      exportNames.push(name);
      return `const ${name} =`;
    }
  );

  const argNames = Object.keys(depMap);
  const argVals = Object.values(depMap);
  const fn = new Function(
    ...argNames,
    `${src}\nreturn { ${exportNames.join(', ')} };`
  );
  return fn(...argVals);
}

export function createMockAsyncStorage() {
  const store = new Map();
  return {
    store,
    clear() {
      store.clear();
    },
    async getItem(key) {
      return store.has(key) ? store.get(key) : null;
    },
    async setItem(key, value) {
      store.set(key, String(value));
    },
    async removeItem(key) {
      store.delete(key);
    },
    async multiGet(keys) {
      return keys.map((key) => [key, store.has(key) ? store.get(key) : null]);
    },
    async multiRemove(keys) {
      keys.forEach((key) => store.delete(key));
    },
  };
}
