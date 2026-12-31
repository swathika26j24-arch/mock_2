import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { en } from '../src/constants/locales/en.js';
import { ta } from '../src/constants/locales/ta.js';
import { ROUTES } from '../src/navigation/routes.js';
import {
  ROOT,
  listJsFiles,
  loadModuleWithMocks,
  readProjectFile,
} from './helpers/loadModule.mjs';

const { validateExternalUrl, isTrustedGovHostname } = loadModuleWithMocks(
  'src/utils/urlValidator.js',
  { Linking: {} }
);

function collectKeys(obj, prefix = '') {
  const keys = [];
  for (const [k, v] of Object.entries(obj)) {
    const next = prefix ? `${prefix}.${k}` : k;
    if (v && typeof v === 'object' && !Array.isArray(v)) {
      keys.push(...collectKeys(v, next));
    } else {
      keys.push(next);
    }
  }
  return keys;
}

test('urlValidator allows only HTTPS official .gov.in and .nic.in links', () => {
  assert.equal(validateExternalUrl('https://pmkisan.gov.in').valid, true);
  assert.equal(validateExternalUrl('https://agrimachinery.nic.in/path?x=1').valid, true);
  assert.equal(validateExternalUrl('https://www.india.gov.in').valid, true);

  assert.equal(validateExternalUrl('http://pmkisan.gov.in').valid, false);
  assert.equal(validateExternalUrl('javascript:alert(1)').valid, false);
  assert.equal(validateExternalUrl('data:text/html,<script>').valid, false);
  assert.equal(validateExternalUrl('https://evil.example.com').valid, false);
  assert.equal(validateExternalUrl('https://gov.in.evil.com').valid, false);
  assert.equal(validateExternalUrl('https://fakegov.in').valid, false);
  assert.equal(validateExternalUrl('https://user:pass@pmkisan.gov.in').valid, false);
  assert.equal(validateExternalUrl('').valid, false);
  assert.equal(validateExternalUrl(null).valid, false);

  assert.equal(isTrustedGovHostname('www.myscheme.gov.in'), true);
  assert.equal(isTrustedGovHostname('pmfby.gov.in.'), true);
  assert.equal(isTrustedGovHostname('notgov.in'), false);
});

test('EligibilityScreen history logging omits personal age, income, and occupation', () => {
  const eligSrc = readProjectFile('src/screens/EligibilityScreen.js');
  const historyCall = eligSrc.match(/recordHistoryEvent\(\{[\s\S]*?\}\);/);
  assert.ok(historyCall, 'Missing recordHistoryEvent call');
  assert.equal(historyCall[0].includes('age:'), false);
  assert.equal(historyCall[0].includes('annualIncome'), false);
  assert.equal(historyCall[0].includes('occupation'), false);
});

test('English and Tamil dictionaries have 100% key parity and matching list lengths', () => {
  const enKeys = collectKeys(en);
  const taKeys = collectKeys(ta);
  assert.deepEqual(enKeys.filter((k) => !taKeys.includes(k)), []);
  assert.deepEqual(taKeys.filter((k) => !enKeys.includes(k)), []);
  assert.equal(enKeys.length, taKeys.length);
  assert.equal(en.onboarding.slides.length, ta.onboarding.slides.length);
  assert.equal(en.faqs.items.length, ta.faqs.items.length);
  assert.equal(en.help.faqs.length, ta.help.faqs.length);
});

test('all t.<section>.<key> references in src/ exist in locales', () => {
  const files = listJsFiles('src');
  const missing = [];
  for (const file of files) {
    const src = fs.readFileSync(file, 'utf8');
    for (const match of src.matchAll(/\bt\.([a-zA-Z0-9_]+)\.([a-zA-Z0-9_]+)\b/g)) {
      const [, section, key] = match;
      if (!en[section] || !Object.prototype.hasOwnProperty.call(en[section], key)) {
        missing.push(`${path.relative(ROOT, file)}: t.${section}.${key}`);
      }
    }
  }
  assert.deepEqual(missing, []);
});

test('all 15 screens exist, are exported, and every ROUTES entry is wired', () => {
  const appNav = readProjectFile('src/navigation/AppNavigator.js');
  const tabNav = readProjectFile('src/navigation/MainTabNavigator.js');
  const screensIdx = readProjectFile('src/screens/index.js');
  const expectedScreens = [
    'SplashScreen',
    'OnboardingScreen',
    'HomeScreen',
    'SchemesScreen',
    'EligibilityScreen',
    'SavedSchemesScreen',
    'ProfileScreen',
    'SchemeDetailsScreen',
    'CompareScreen',
    'ApplicationGuideScreen',
    'HistoryScreen',
    'SettingsScreen',
    'HelpScreen',
    'FaqsScreen',
    'AboutScreen',
  ];

  for (const screenName of expectedScreens) {
    assert.ok(fs.existsSync(path.join(ROOT, 'src/screens', `${screenName}.js`)));
    assert.ok(screensIdx.includes(screenName));
  }

  for (const key of Object.keys(ROUTES)) {
    if (key === 'SPLASH') {
      assert.ok(appNav.includes('SplashScreen'));
    } else {
      assert.ok(appNav.includes(`ROUTES.${key}`) || tabNav.includes(`ROUTES.${key}`));
    }
  }

  assert.equal(appNav.includes('headerBackTitleVisible'), false);
});

test('no TypeScript or Dart files exist and all relative JS imports resolve', () => {
  const forbidden = [];
  function walk(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (entry.name === 'node_modules' || entry.name === '.git' || entry.name === '.expo') continue;
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (/\.(ts|tsx|dart)$/.test(entry.name)) forbidden.push(full);
    }
  }
  walk(ROOT);
  assert.deepEqual(forbidden, []);

  const allJsFiles = [
    path.join(ROOT, 'App.js'),
    path.join(ROOT, 'index.js'),
    ...listJsFiles('src'),
  ];
  const brokenImports = [];
  for (const file of allJsFiles) {
    const src = fs.readFileSync(file, 'utf8');
    const dir = path.dirname(file);
    for (const match of src.matchAll(/from\s+['"](\.[^'"]+)['"]/g)) {
      const target = match[1];
      const candidates = [
        path.resolve(dir, target),
        path.resolve(dir, `${target}.js`),
        path.resolve(dir, target, 'index.js'),
      ];
      if (!candidates.some((c) => fs.existsSync(c) && fs.statSync(c).isFile())) {
        brokenImports.push(`${path.relative(ROOT, file)} -> ${target}`);
      }
    }
  }
  assert.deepEqual(brokenImports, []);
});

test('interactive components have onPress handlers and no console.log/TODO/FIXME leftovers', () => {
  const allJsFiles = [
    path.join(ROOT, 'App.js'),
    path.join(ROOT, 'index.js'),
    ...listJsFiles('src'),
  ];
  const missingPress = [];
  const leftovers = [];

  for (const file of allJsFiles) {
    const src = fs.readFileSync(file, 'utf8');
    const rel = path.relative(ROOT, file);

    if (!rel.endsWith(path.join('common', 'Button.js'))) {
      for (const m of src.matchAll(/<(TouchableOpacity|Button|ScreenLinkCard|CategoryChip|FilterChip)\b([\s\S]*?)(\/?>)/g)) {
        if (!m[2].includes('onPress')) {
          missingPress.push(`${rel}: <${m[1]}>`);
        }
      }
    }

    if (/onPress=\{\(\)\s*=>\s*\{\s*\}\}/.test(src)) {
      missingPress.push(`${rel}: empty no-op onPress`);
    }

    src.split('\n').forEach((line, idx) => {
      if (/\b(console\.log|debugger|TODO|FIXME)\b/.test(line)) {
        leftovers.push(`${rel}:${idx + 1}`);
      }
    });
  }

  assert.deepEqual(missingPress, []);
  assert.deepEqual(leftovers, []);
});
