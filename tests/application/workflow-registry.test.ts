import { describe, expect, it } from 'vitest';
import { WorkflowRegistry } from '../../src/application/workflow-registry.js';

describe('WorkflowRegistry', () => {
  it('registers a workflow', () => {
    const registry = new WorkflowRegistry();

    const workflow = {
      name: 'email-workflow',
      execute: async () => 'sent',
    };

    const registered = registry.register(workflow);

    expect(registered.definition).toBe(workflow);
    expect(registry.has('email-workflow')).toBe(true);
  });

  it('rejects duplicate workflow names', () => {
    const registry = new WorkflowRegistry();

    const workflow = {
      name: 'email-workflow',
      execute: async () => 'sent',
    };

    registry.register(workflow);

    expect(() => registry.register(workflow)).toThrow(
      'Workflow already registered: email-workflow',
    );
  });

  it('retrieves a registered workflow', () => {
    const registry = new WorkflowRegistry();

    const workflow = {
      name: 'email-workflow',
      execute: async () => 'sent',
    };

    registry.register(workflow);

    expect(registry.get('email-workflow')?.definition).toBe(workflow);
  });

  it('returns undefined for unknown workflows', () => {
    const registry = new WorkflowRegistry();

    expect(registry.get('unknown')).toBeUndefined();
  });

  it('returns all registered workflows', () => {
    const registry = new WorkflowRegistry();

    registry.register({
      name: 'workflow-one',
      execute: async () => 'one',
    });

    registry.register({
      name: 'workflow-two',
      execute: async () => 'two',
    });

    expect(registry.getAll()).toHaveLength(2);
  });
});
