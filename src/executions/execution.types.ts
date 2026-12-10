export type ExecutionStatus =
  'PENDING' | 'RUNNING' | 'COMPLETED' | 'FAILED' | 'CANCELLED' | 'TIMED_OUT';

export interface WorkflowExecution<TInput = unknown, TOutput = unknown> {
  id: string;
  workflowName: string;
  status: ExecutionStatus;
  input: TInput;
  output?: TOutput;
  createdAt: Date;
  startedAt?: Date;
  completedAt?: Date;
}
