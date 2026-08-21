import { describe, it, expect } from 'vitest';
import { todosSlice } from '../features/todos/todosSlice';
import { PayloadAction } from '@reduxjs/toolkit';

describe('todos reducer', () => {
  const { reducer, actions } = todosSlice;

  it('should handle initial state', () => {
    expect(reducer(undefined, {} as PayloadAction)).toEqual([]);
  });

  it('should handle ADD_TODO', () => {
    expect(
      reducer([], actions.addTodo({ text: 'Run the tests', id: 0 }))
    ).toEqual([
      {
        text: 'Run the tests',
        completed: false,
        id: 0
      }
    ]);

    expect(
      reducer(
        [
          {
            text: 'Run the tests',
            completed: false,
            id: 0
          }
        ],
        actions.addTodo({ text: 'Use Redux', id: 1 })
      )
    ).toEqual([
      {
        text: 'Run the tests',
        completed: false,
        id: 0
      },
      {
        text: 'Use Redux',
        completed: false,
        id: 1
      }
    ]);

    expect(
      reducer(
        [
          {
            text: 'Run the tests',
            completed: false,
            id: 0
          },
          {
            text: 'Use Redux',
            completed: false,
            id: 1
          }
        ],
        actions.addTodo({ text: 'Fix the tests', id: 2 })
      )
    ).toEqual([
      {
        text: 'Run the tests',
        completed: false,
        id: 0
      },
      {
        text: 'Use Redux',
        completed: false,
        id: 1
      },
      {
        text: 'Fix the tests',
        completed: false,
        id: 2
      }
    ]);
  });

  it('should handle TOGGLE_TODO', () => {
    expect(
      reducer(
        [
          {
            text: 'Run the tests',
            completed: false,
            id: 1
          },
          {
            text: 'Use Redux',
            completed: false,
            id: 0
          }
        ],
        actions.toggleTodo(1)
      )
    ).toEqual([
      {
        text: 'Run the tests',
        completed: true,
        id: 1
      },
      {
        text: 'Use Redux',
        completed: false,
        id: 0
      }
    ]);
  });

  it('should not toggle a non-existent TODO', () => {
    expect(
      reducer(
        [
          {
            text: 'Run the tests',
            completed: false,
            id: 1
          },
          {
            text: 'Use Redux',
            completed: false,
            id: 0
          }
        ],
        actions.toggleTodo(999)
      )
    ).toEqual([
      {
        text: 'Run the tests',
        completed: false,
        id: 1
      },
      {
        text: 'Use Redux',
        completed: false,
        id: 0
      }
    ]);
  });

  it('should not add a TODO with an existing ID', () => {
    expect(
      reducer(
        [
          {
            text: 'Run the tests',
            completed: false,
            id: 0
          }
        ],
        actions.addTodo({ text: 'Duplicate ID', id: 0 })
      )
    ).toEqual([
      {
        text: 'Run the tests',
        completed: false,
        id: 0
      }
    ]);
  });
});