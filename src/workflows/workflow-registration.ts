import type { WorkflowDefinition } from './workflow.types.js';

export interface RegisteredWorkflow<TInput = unknown, TOutput = unknown> {
  definition: WorkflowDefinition<TInput, TOutput>;
  registeredAt: Date;
}

export function registerWorkflow<TInput, TOutput>(
  definition: WorkflowDefinition<TInput, TOutput>,
): RegisteredWorkflow<TInput, TOutput> {
  if (!definition.name.trim()) {
    throw new Error('Workflow name cannot be empty');
  }

  return {
    definition,
    registeredAt: new Date(),
  };
}
