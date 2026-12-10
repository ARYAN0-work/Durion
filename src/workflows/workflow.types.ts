import type { ExecutionContext } from '../executions/execution-context.types.js';

export interface WorkflowDefinition<TInput = unknown, TOutput = unknown> {
  name: string;
  execute(input: TInput, context: ExecutionContext): Promise<TOutput>;
}
