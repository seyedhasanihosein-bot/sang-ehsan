import { fileURLToPath } from 'url';
import { readJsonArray, writeJsonArray } from '../utils/jsonStore.js';

const logsFilePath = fileURLToPath(new URL('../data/activity_logs.json', import.meta.url));
let logWriteQueue = Promise.resolve();

async function readLogs() {
  await logWriteQueue;
  return readJsonArray(logsFilePath);
}

export async function addLog(entry) {
  const operation = logWriteQueue.then(async () => {
    const logs = await readJsonArray(logsFilePath);
    logs.unshift(entry);
    if (logs.length > 5000) logs.length = 5000;
    await writeJsonArray(logsFilePath, logs);
    return entry;
  });
  logWriteQueue = operation.catch(() => {});
  return operation;
}

export async function getLogs(filters = {}) {
  let logs = await readLogs();
  if (filters.adminId) logs = logs.filter((l) => l.adminId === filters.adminId);
  if (filters.action) logs = logs.filter((l) => l.action === filters.action);
  if (filters.entity) logs = logs.filter((l) => l.entity === filters.entity);
  if (filters.from) logs = logs.filter((l) => new Date(l.timestamp) >= new Date(filters.from));
  if (filters.to) logs = logs.filter((l) => new Date(l.timestamp) <= new Date(filters.to));
  return logs.slice(0, filters.limit || 200);
}
