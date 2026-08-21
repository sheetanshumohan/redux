import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';

describe('symbol-observable', () => {
  const originalSymbol = globalThis.Symbol;

  beforeEach(() => {
    vi.resetModules();
  });

  afterEach(() => {
    // Restore the original Symbol after each test
    vi.stubGlobal('Symbol', originalSymbol);
  });

  const createSymbolFunction = (observable: any) => {
    const fn = function () {
      /* dummy implementation */
    } as any;
    fn.observable = observable;
    return fn;
  };

  it('returns Symbol.observable when it is available', async () => {
    const fakeObservable = Symbol('observable');
    vi.stubGlobal('Symbol', createSymbolFunction(fakeObservable));

    const mod = await import('./symbol-observable');
    const exported = mod.default;

    expect(exported).toBe(fakeObservable);
    expect(typeof exported).toBe('symbol');
  });

  it('falls back to "@@observable" when Symbol.observable is undefined', async () => {
    vi.stubGlobal('Symbol', createSymbolFunction(undefined));

    const mod = await import('./symbol-observable');
    const exported = mod.default;

    expect(exported).toBe('@@observable');
    expect(typeof exported).toBe('string');
  });

  it('falls back to "@@observable" when global Symbol is not a function', async () => {
    vi.stubGlobal('Symbol', null);

    const mod = await import('./symbol-observable');
    const exported = mod.default;

    expect(exported).toBe('@@observable');
    expect(typeof exported).toBe('string');
  });

  it('returns the value of Symbol.observable even if it is not a symbol', async () => {
    const nonSymbolValue = 'not-a-symbol';
    vi.stubGlobal('Symbol', createSymbolFunction(nonSymbolValue));

    const mod = await import('./symbol-observable');
    const exported = mod.default;

    expect(exported).toBe(nonSymbolValue);
    expect(typeof exported).toBe('string');
  });

  it('does not modify the global Symbol.observable after import', async () => {
    const originalObservable = Symbol('original');
    const fakeSymbolFunc = createSymbolFunction(originalObservable);
    vi.stubGlobal('Symbol', fakeSymbolFunc);

    const mod = await import('./symbol-observable');
    const exported = mod.default;

    // The global Symbol.observable should remain unchanged
    expect(globalThis.Symbol.observable).toBe(originalObservable);
    expect(exported).toBe(originalObservable);
  });

  it('exports the same value across multiple imports', async () => {
    const fakeObservable = Symbol('shared');
    vi.stubGlobal('Symbol', createSymbolFunction(fakeObservable));

    const mod1 = await import('./symbol-observable');
    const mod2 = await import('./symbol-observable');

    expect(mod1.default).toBe(mod2.default);
    expect(mod1.default).toBe(fakeObservable);
  });
});