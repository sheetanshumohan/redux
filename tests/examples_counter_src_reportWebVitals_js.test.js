import { describe, it, vi, expect } from 'vitest';
import reportWebVitals from './reportWebVitals';

vi.mock('web-vitals', () => ({
  getCLS: vi.fn(),
  getFID: vi.fn(),
  getFCP: vi.fn(),
  getLCP: vi.fn(),
  getTTFB: vi.fn(),
}));

describe('reportWebVitals', () => {
  it('should call web-vitals functions with onPerfEntry when provided', async () => {
    const mockOnPerfEntry = vi.fn();
    const { getCLS, getFID, getFCP, getLCP, getTTFB } = await import('web-vitals');

    reportWebVitals(mockOnPerfEntry);

    expect(getCLS).toHaveBeenCalledWith(mockOnPerfEntry);
    expect(getFID).toHaveBeenCalledWith(mockOnPerfEntry);
    expect(getFCP).toHaveBeenCalledWith(mockOnPerfEntry);
    expect(getLCP).toHaveBeenCalledWith(mockOnPerfEntry);
    expect(getTTFB).toHaveBeenCalledWith(mockOnPerfEntry);
  });

  it('should not call web-vitals functions when onPerfEntry is not provided', async () => {
    const { getCLS, getFID, getFCP, getLCP, getTTFB } = await import('web-vitals');

    reportWebVitals();

    expect(getCLS).not.toHaveBeenCalled();
    expect(getFID).not.toHaveBeenCalled();
    expect(getFCP).not.toHaveBeenCalled();
    expect(getLCP).not.toHaveBeenCalled();
    expect(getTTFB).not.toHaveBeenCalled();
  });
});