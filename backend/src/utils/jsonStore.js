import { mkdir, readFile, rename, writeFile } from 'fs/promises';
import { dirname } from 'path';

export async function readJsonArray(filePath) {
  try {
    const contents = await readFile(filePath, 'utf8');
    const data = JSON.parse(contents);

    if (!Array.isArray(data)) {
      throw new Error(`Expected an array in ${filePath}.`);
    }

    return data;
  } catch (error) {
    if (error.code === 'ENOENT') {
      await writeJsonArray(filePath, []);
      return [];
    }

    if (error instanceof SyntaxError) {
      throw new Error(`Invalid JSON data in ${filePath}. Restore the file from a backup.`);
    }

    throw error;
  }
}

export async function writeJsonArray(filePath, data) {
  await mkdir(dirname(filePath), { recursive: true });

  const temporaryPath = `${filePath}.${process.pid}.${Date.now()}.tmp`;
  await writeFile(temporaryPath, JSON.stringify(data, null, 2), 'utf8');
  await rename(temporaryPath, filePath);
}
