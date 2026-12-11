import type { RegisteredWorkflow } from '../workflows/workflow-registration.js';
import type { WorkflowDefinition } from '../workflows/workflow.types.js';
import { registerWorkflow } from '../workflows/workflow-registration.js';

export class WorkflowRegistry {
  private readonly workflows = new Map<string, RegisteredWorkflow>();

  register<TInput, TOutput>(
    definition: WorkflowDefinition<TInput, TOutput>,
  ): RegisteredWorkflow<TInput, TOutput> {
    if (this.workflows.has(definition.name)) {
      throw new Error(`Workflow already registered: ${definition.name}`);
    }

    const registeredWorkflow = registerWorkflow(definition);

    this.workflows.set(definition.name, registeredWorkflow);

    return registeredWorkflow;
  }

  get(name: string): RegisteredWorkflow | undefined {
    return this.workflows.get(name);
  }

  getAll(): RegisteredWorkflow[] {
    return Array.from(this.workflows.values());
  }

  has(name: string): boolean {
    return this.workflows.has(name);
  }
}
