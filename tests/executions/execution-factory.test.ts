import { describe, expect, it } from 'vitest';
import { createWorkflowExecution } from '../../src/executions/execution-factory.js';

describe('createWorkflowExecution', () => {
  it('should create a pending workflow execution', () => {
    const execution = createWorkflowExecution('process-payment', {
      amount: 500,
    });

    expect(execution.workflowName).toBe('process-payment');
    expect(execution.status).toBe('PENDING');
    expect(execution.input).toEqual({ amount: 500 });
    expect(execution.id).toBeDefined();
    expect(execution.createdAt).toBeInstanceOf(Date);
  });

  it('should generate unique execution IDs', () => {
    const first = createWorkflowExecution('process-payment', {});
    const second = createWorkflowExecution('process-payment', {});

    expect(first.id).not.toBe(second.id);
  });

  it('should reject an empty workflow name', () => {
    expect(() => createWorkflowExecution('', {})).toThrow('Workflow name cannot be empty');
  });

  it('should reject a whitespace-only workflow name', () => {
    expect(() => createWorkflowExecution('   ', {})).toThrow('Workflow name cannot be empty');
  });
});
