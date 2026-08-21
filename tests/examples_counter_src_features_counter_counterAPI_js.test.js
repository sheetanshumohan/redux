import { describe, it, expect, vi } from 'vitest';
import { fetchCount } from './counterAPI';

describe('fetchCount', () => {
  it('should return the correct data when called with a specific amount', async () => {
    const amount = 5;
    const result = await fetchCount(amount);
    expect(result).toEqual({ data: amount });
  });

  it('should return the default data when called without an amount', async () => {
    const result = await fetchCount();
    expect(result).toEqual({ data: 1 });
  });

  it('should resolve after approximately 500ms', async () => {
    const amount = 3;
    const start = Date.now();
    await fetchCount(amount);
    const duration = Date.now() - start;
    expect(duration).toBeGreaterThanOrEqual(500);
  });
});