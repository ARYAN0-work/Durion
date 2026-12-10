import { describe, expect, it } from 'vitest';
import {
  canTransition,
  transitionExecution,
} from '../../src/executions/execution-state-machine.js';

describe('Execution State Machine', () => {
  it('should allow PENDING -> RUNNING', () => {
    expect(canTransition('PENDING', 'RUNNING')).toBe(true);
  });

  it('should allow PENDING -> CANCELLED', () => {
    expect(canTransition('PENDING', 'CANCELLED')).toBe(true);
  });

  it('should allow RUNNING -> COMPLETED', () => {
    expect(canTransition('RUNNING', 'COMPLETED')).toBe(true);
  });

  it('should allow RUNNING -> FAILED', () => {
    expect(canTransition('RUNNING', 'FAILED')).toBe(true);
  });

  it('should reject invalid transitions', () => {
    expect(canTransition('PENDING', 'COMPLETED')).toBe(false);
    expect(canTransition('COMPLETED', 'RUNNING')).toBe(false);
    expect(canTransition('FAILED', 'COMPLETED')).toBe(false);
  });

  it('should return the next status for a valid transition', () => {
    expect(transitionExecution('PENDING', 'RUNNING')).toBe('RUNNING');
  });

  it('should throw when a transition is invalid', () => {
    expect(() => transitionExecution('PENDING', 'COMPLETED')).toThrow(
      'Invalid execution transition: PENDING -> COMPLETED',
    );
  });
});
