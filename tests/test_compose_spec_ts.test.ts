import { describe, it, expect } from 'vitest';
import { compose } from '../src';

type AnyFunc = (...args: any[]) => any;

describe('compose', () => {
  it('composes functions from right to left', () => {
    const fn = compose(
      (x: number) => x + 1,
      (x: number) => x * 2,
      (x: number) => x / 3,
    );
    expect(fn(9)).toBe(7);
  });

  it('handles higher‑order functions correctly', () => {
    const add = (x: number) => x + 1;
    const mul = (x: number) => x * 2;
    const div = (x: number) => x / 3