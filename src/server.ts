import { createServer } from 'node:http';
import { WorkflowRegistry } from './application/workflow-registry.js';
import { createApp } from './app.js';

const PORT = Number(process.env.PORT) || 3000;

const workflowRegistry = new WorkflowRegistry();
const app = createApp(workflowRegistry);
const server = createServer(app);

server.listen(PORT, () => {
  console.log(`Durion server running on port ${PORT}`);
});

function shutdown(signal: string): void {
  console.log(`${signal} received. Shutting down Durion...`);

  server.close((error) => {
    if (error) {
      console.error('Error during server shutdown:', error);
      process.exitCode = 1;
      return;
    }

    console.log('Durion server shut down successfully.');
  });
}

process.once('SIGINT', () => shutdown('SIGINT'));
process.once('SIGTERM', () => shutdown('SIGTERM'));

export { app, server, workflowRegistry };
