import { afterEach, describe, expect, it } from 'vitest';
import type { Server } from 'node:http';
import { createApp } from '../../src/app.js';
import { WorkflowRegistry } from '../../src/application/workflow-registry.js';

describe('Application integration', () => {
  let server: Server;

  afterEach(async () => {
    if (server?.listening) {
      await new Promise<void>((resolve, reject) => {
        server.close((error) => {
          if (error) reject(error);
          else resolve();
        });
      });
    }
  });

  async function startServer(registry: WorkflowRegistry) {
    const app = createApp(registry);

    server = app.listen(0);

    await new Promise<void>((resolve) => {
      server.once('listening', resolve);
    });

    const address = server.address();

    if (!address || typeof address === 'string') {
      throw new Error('Unable to determine server address');
    }

    return `http://127.0.0.1:${address.port}`;
  }

  it('returns application health status', async () => {
    const registry = new WorkflowRegistry();
    const baseUrl = await startServer(registry);

    const response = await fetch(`${baseUrl}/health`);

    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({
      status: 'ok',
      service: 'durion',
    });
  });

  it('returns registered workflows through HTTP', async () => {
    const registry = new WorkflowRegistry();

    registry.register({
      name: 'email-workflow',
      execute: async () => 'email sent',
    });

    const baseUrl = await startServer(registry);

    const response = await fetch(`${baseUrl}/workflows`);
    const body = await response.json();

    expect(response.status).toBe(200);
    expect(body.workflows).toHaveLength(1);
    expect(body.workflows[0].name).toBe('email-workflow');
    expect(body.workflows[0].registeredAt).toBeDefined();
  });

  it('returns an empty list when no workflows are registered', async () => {
    const registry = new WorkflowRegistry();
    const baseUrl = await startServer(registry);

    const response = await fetch(`${baseUrl}/workflows`);
    const body = await response.json();

    expect(body.workflows).toEqual([]);
  });
});
