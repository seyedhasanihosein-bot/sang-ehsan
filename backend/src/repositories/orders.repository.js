import { fileURLToPath } from 'url';
import { readJsonArray, writeJsonArray } from '../utils/jsonStore.js';

const ordersFilePath = fileURLToPath(new URL('../data/orders.json', import.meta.url));
let orderWriteQueue = Promise.resolve();

async function readOrders() {
  await orderWriteQueue;
  return readJsonArray(ordersFilePath);
}

function updateOrders(update) {
  const operation = orderWriteQueue.then(async () => {
    const orders = await readJsonArray(ordersFilePath);
    const result = await update(orders);
    await writeJsonArray(ordersFilePath, orders);
    return result;
  });

  orderWriteQueue = operation.catch(() => {});
  return operation;
}

export { readOrders, updateOrders };
