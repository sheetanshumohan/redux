import { describe, it, expect, vi } from 'vitest';
import { fetchCounter } from './counterAPI';

describe('fetchCounter', () => {
  it('should return a number between 1 and 100', async () => {
    vi.useFakeTimers();
    const promise = fetchCounter();
    vi.advanceTimersByTime(500);
    const result = await promise;
    expect(result).toBeGreaterThanOrEqual(1);
    expect(result).toBeLessThanOrEqual(100);
    vi.useRealTimers();
  });

  it('should resolve after 500ms', async () => {
    vi.useFakeTimers();
    const promise = fetchCounter();
    const spy = vi.fn();
    promise.then(spy);
    vi.advanceTimersByTime(499);
    expect(spy).not.toHaveBeenCalled();
    vi.advanceTimersByTime(1);
    await promise;
    expect(spy).toHaveBeenCalled();
    vi.useRealTimers();
  });
});