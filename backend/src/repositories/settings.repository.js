import { fileURLToPath } from 'url';
import { readFile, writeFile } from 'fs/promises';

const settingsPath = fileURLToPath(new URL('../data/settings.json', import.meta.url));

export async function getSettings() {
  const raw = await readFile(settingsPath, 'utf8');
  return JSON.parse(raw);
}

export async function updateSettings(updates) {
  const current = await getSettings();
  const merged = deepMerge(current, updates);
  await writeFile(settingsPath, JSON.stringify(merged, null, 2), 'utf8');
  return merged;
}

function deepMerge(target, source) {
  const result = { ...target };
  for (const key of Object.keys(source)) {
    if (source[key] && typeof source[key] === 'object' && !Array.isArray(source[key])) {
      result[key] = deepMerge(target[key] || {}, source[key]);
    } else {
      result[key] = source[key];
    }
  }
  return result;
}
