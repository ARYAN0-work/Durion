import { describe, expect, it } from 'vitest';
import { registerWorkflow } from '../../src/workflows/workflow-registration.js';
import type { WorkflowDefinition } from '../../src/workflows/workflow.types.js';

describe('registerWorkflow', () => {
  const paymentWorkflow: WorkflowDefinition<{ amount: number }, string> = {
    name: 'process-payment',

    async execute(input) {
      return `Payment of ${input.amount} processed`;
    },
  };

  it('should register a valid workflow', () => {
    const registered = registerWorkflow(paymentWorkflow);

    expect(registered.definition).toBe(paymentWorkflow);
    expect(registered.registeredAt).toBeInstanceOf(Date);
  });

  it('should reject an empty workflow name', () => {
    const invalidWorkflow = {
      ...paymentWorkflow,
      name: '',
    };

    expect(() => registerWorkflow(invalidWorkflow)).toThrow('Workflow name cannot be empty');
  });

  it('should reject a workflow name containing only whitespace', () => {
    const invalidWorkflow = {
      ...paymentWorkflow,
      name: '   ',
    };

    expect(() => registerWorkflow(invalidWorkflow)).toThrow('Workflow name cannot be empty');
  });
});
