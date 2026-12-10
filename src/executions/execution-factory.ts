import { randomUUID } from 'node:crypto';
import type { WorkflowExecution } from './execution.types.js';

export function createWorkflowExecution<TInput>(
  workflowName: string,
  input: TInput,
): WorkflowExecution<TInput> {
  if (!workflowName.trim()) {
    throw new Error('Workflow name cannot be empty');
  }

  return {
    id: randomUUID(),
    workflowName,
    status: 'PENDING',
    input,
    createdAt: new Date(),
  };
}
