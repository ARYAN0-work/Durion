export interface ExecutionContext {
  executionId: string;
  workflowName: string;
  signal: AbortSignal;
}
