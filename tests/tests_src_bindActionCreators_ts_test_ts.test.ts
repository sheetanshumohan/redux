import { describe, it, expect, vi } from 'vitest';
import bindActionCreators from '../src/bindActionCreators';

describe('bindActionCreators', () => {
  const dispatch = vi.fn();

  afterEach(() => {