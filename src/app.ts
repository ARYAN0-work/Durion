import express from 'express';
import type { WorkflowRegistry } from './application/workflow-registry.js';

export function createApp(workflowRegistry: WorkflowRegistry) {
  const app = express();

  app.use(express.json());

  app.get('/health', (_req, res) => {
    res.status(200).json({
      status: 'ok',
      service: 'durion',
    });
  });

  app.get('/workflows', (_req, res) => {
    const workflows = workflowRegistry.getAll();

    res.status(200).json({
      workflows: workflows.map((workflow) => ({
        name: workflow.definition.name,
        registeredAt: workflow.registeredAt,
      })),
    });
  });

  return app;
}
