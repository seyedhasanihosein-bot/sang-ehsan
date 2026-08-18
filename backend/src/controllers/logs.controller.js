import { listLogs } from '../services/logs.service.js';
import { successResponse } from '../utils/apiResponse.js';

export async function getLogs(request, response) {
  const filters = {
    adminId: request.query.adminId,
    action: request.query.action,
    entity: request.query.entity,
    from: request.query.from,
    to: request.query.to,
    limit: Math.min(Number(request.query.limit) || 200, 1000),
  };
  const logs = await listLogs(filters);
  return successResponse(response, logs);
}
