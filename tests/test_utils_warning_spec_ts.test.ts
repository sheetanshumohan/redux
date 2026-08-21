import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { warning } from '@internal/utils/warning';

describe('warning', () => {
  let consoleErrorSpy: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    consoleErrorSpy = vi.spyOn(console, 'error');
  });

  afterEach(() => {
    consoleErrorSpy.mockRestore();
  });

  it('should call console.error when available', () => {
    warning('test warning');
    expect(consoleErrorSpy).toHaveBeenCalledWith('test warning');
  });

  it('should not throw when console.error is not available', () => {
    consoleErrorSpy.mockRestore();
    (console as any).error = undefined;
    expect(() => warning('test warning')).not.toThrow();
  });

  it('should not throw when console is not available', () => {
    const originalConsole = global.console;
    (global as any).console = undefined;
    expect(() => warning('test warning')).not.toThrow();
    global.console = originalConsole;
  });
});