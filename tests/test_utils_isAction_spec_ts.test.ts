import { isAction } from '@/utils/isAction';

describe('isAction', () => {
  it('should return true for valid action objects', () => {
    const validActions = [
      { type: 'INCREMENT' },
      { type: 'DECREMENT', payload: 1 },
      { type: 'FETCH_DATA', meta: { url: '/api/data' } },
    ];

    validActions.forEach((action) => {
      expect(isAction(action)).toBe(true);
    });
  });

  it('should return false for invalid action objects', () => {
    const invalidActions = [
      {},
      { type: 123 },
      { type: 'VALID', payload: { nested: { value: true } } },
      null,
      undefined,
      'string',
      42,
      [],
    ];

    invalidActions.forEach((action) => {
      expect(isAction(action)).toBe(false);
    });
  });
});