import type { ExecutionStatus } from './execution.types.js';

const allowedTransitions: Record<ExecutionStatus, readonly ExecutionStatus[]> = {
  PENDING: ['RUNNING', 'CANCELLED'],
  RUNNING: ['COMPLETED', 'FAILED', 'CANCELLED', 'TIMED_OUT'],
  COMPLETED: [],
  FAILED: [],
  CANCELLED: [],
  TIMED_OUT: [],
};

export function canTransition(
  currentStatus: ExecutionStatus,
  nextStatus: ExecutionStatus,
): boolean {
  return allowedTransitions[currentStatus].includes(nextStatus);
}
