import { randomUUID } from 'crypto';
import { addLog, getLogs } from '../repositories/logs.repository.js';

export async function logActivity(adminUser, action, entity, details = {}) {
  return addLog({
    id: `log_${randomUUID()}`,
    adminId: adminUser.id,
    adminName: adminUser.fullName,
    adminEmail: adminUser.email,
    action,
    entity,
    details,
    timestamp: new Date().toISOString(),
  });
}

export async function listLogs(filters) {
  return getLogs(filters);
}
