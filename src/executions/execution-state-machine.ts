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

export function transitionExecution(
  currentStatus: ExecutionStatus,
  nextStatus: ExecutionStatus,
): ExecutionStatus {
  if (!canTransition(currentStatus, nextStatus)) {
    throw new Error(`Invalid execution transition: ${currentStatus} -> ${nextStatus}`);
  }

  return nextStatus;
}
