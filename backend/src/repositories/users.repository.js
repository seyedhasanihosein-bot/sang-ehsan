import { fileURLToPath } from 'url';
import { readJsonArray, writeJsonArray } from '../utils/jsonStore.js';

const usersFilePath = fileURLToPath(new URL('../data/users.json', import.meta.url));
let userWriteQueue = Promise.resolve();

async function readUsers() {
  await userWriteQueue;
  return readJsonArray(usersFilePath);
}

function updateUsers(updateFn) {
  const operation = userWriteQueue.then(async () => {
    const users = await readJsonArray(usersFilePath);
    const result = await updateFn(users);
    await writeJsonArray(usersFilePath, users);
    return result;
  });
  userWriteQueue = operation.catch(() => {});
  return operation;
}

export async function getAllUsers() {
  const users = await readUsers();
  return users.map(({ passwordHash, ...user }) => user);
}

export async function getUserById(id) {
  const users = await readUsers();
  const user = users.find((u) => u.id === id);
  if (!user) return null;
  const { passwordHash, ...safeUser } = user;
  return safeUser;
}

export async function getUserByEmail(email) {
  const users = await readUsers();
  return users.find((u) => u.email.toLowerCase() === email.toLowerCase()) || null;
}

export async function createUser(userData) {
  return updateUsers((users) => {
    users.push(userData);
    return userData;
  });
}

export async function updateUser(id, updates) {
  return updateUsers((users) => {
    const index = users.findIndex((u) => u.id === id);
    if (index === -1) return null;
    users[index] = { ...users[index], ...updates, updatedAt: new Date().toISOString() };
    return users[index];
  });
}

export async function deleteUser(id) {
  return updateUsers((users) => {
    const index = users.findIndex((u) => u.id === id);
    if (index === -1) return false;
    users.splice(index, 1);
    return true;
  });
}
