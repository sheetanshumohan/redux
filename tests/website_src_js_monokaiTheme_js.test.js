import { describe, it, expect } from 'vitest';
import monokaiTheme, { monokaiTheme as named } from './monokaiTheme.js';

describe('monokaiTheme module', () => {
  it('should export a plain object with correct color and backgroundColor', () => {
    expect(monokaiTheme).toHaveProperty('plain');
    const { plain } = monokaiTheme;
    expect(plain).toHaveProperty('color', '#f8f8f2');
    expect(plain).toHaveProperty('backgroundColor', '#272822');
  });

  it('should export a styles array with 9 entries', () => {
    expect(monokaiTheme).toHaveProperty('styles');
    const { styles } = monokaiTheme;
    expect(Array.isArray(styles)).toBe(true);
    expect(styles).toHaveLength(9);
  });

  it('each style entry should have a non-empty types array and a style.color string', () => {
    monokaiTheme.styles.forEach((entry, index) => {
      expect(entry).toHaveProperty('types');
      expect(Array.isArray(entry.types)).toBe(true);
      expect(entry.types.length).toBeGreaterThan(0);
      expect(entry).toHaveProperty('style');
      expect(entry.style).toHaveProperty('color');
      expect(typeof entry.style.color).toBe('string');
      expect(entry.style.color).toMatch(/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/);
    });
  });

  it('should have the expected colors for each token type group', () => {
    const expectedColors = {
      comment: '#c6cad2',
      prolog: '#c6cad2',
      doctype: '#c6cad2',
      cdata: '#c6cad2',
      punctuation: '#F8F8F2',
      property: '#F92672',
      tag: '#F92672',
      constant: '#F92672',
      symbol: '#F92672',
      deleted: '#F92672',
      boolean: '#AE81FF',
      number: '#AE81FF',
      selector: '#a6e22e',
      'attr-name': '#a6e22e',
      string: '#a6e22e',
      char: '#a6e22e',
      builtin: '#a6e22e',
      inserted: '#a6e22e',
      operator: '#F8F8F2',
      entity: '#F8F8F2',
      url: '#F8F8F2',
      variable: '#F8F8F2',
      atrule: '#E6D874',
      'attr-value': '#E6D874',
      function: '#E6D874',
      keyword: '#F92672',
      regex: '#FD971F',
      important: '#FD971F',
    };

    monokaiTheme.styles.forEach((entry) => {
      entry.types.forEach((type) => {
        const expected = expectedColors[type];
        expect(expected).toBeDefined();
        expect(entry.style.color).toBe(expected);
      });
    });
  });

  it('default export should be the same as the named export', () => {
    expect(monokaiTheme).toBe(named);
  });
});