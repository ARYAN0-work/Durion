import { WorkflowRegistry } from './application/workflow-registry.js';
import { createApp } from './app.js';

const PORT = Number(process.env.PORT) || 3000;

const workflowRegistry = new WorkflowRegistry();

const app = createApp(workflowRegistry);

const server = app.listen(PORT, () => {
  console.log(`Durion server running on port ${PORT}`);
});

export { app, server, workflowRegistry };
