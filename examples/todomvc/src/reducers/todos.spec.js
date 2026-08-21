import { todosSlice } from '../features/todos/todosSlice';
import { addTodo, deleteTodo, editTodo, completeTodo, completeAllTodos, clearCompleted } from '../features/todos/todosSlice';

describe('todos reducer', () => {
  it('should handle initial state', () => {
    expect(todosSlice.reducer(undefined, { type: 'unknown' })).toEqual([
      {
        text: 'Use Redux',
        completed: false,
        id: 0
      }
    ]);
  });

  it('should handle ADD_TODO', () => {
    expect(
      todosSlice.reducer([], addTodo({
        text: 'Run the tests'
      }))
    ).toEqual([
      {
        text: 'Run the tests',
        completed: false,
        id: 0
      }
    ]);

    expect(
      todosSlice.reducer(
        [
          {
            text: 'Use Redux',
            completed: false,
            id: 0
          }
        ],
        addTodo({
          text: 'Run the tests'
        })
      )
    ).toEqual([
      {
        text: 'Use Redux',
        completed: false,
        id: 0
      },
      {
        text: 'Run the tests',
        completed: false,
        id: 1
      }
    ]);

    expect(
      todosSlice.reducer(
        [
          {
            text: 'Use Redux',
            completed: false,
            id: 0
          },
          {
            text: 'Run the tests',
            completed: false,
            id: 1
          }
        ],
        addTodo({
          text: 'Fix the tests'
        })
      )
    ).toEqual([
      {
        text: 'Use Redux',
        completed: false,
        id: 0
      },
      {
        text: 'Run the tests',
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

  it('should handle DELETE_TODO', () => {
    expect(
      todosSlice.reducer(
        [
          {
            text: 'Use Redux',
            completed: false,
            id: 0
          },
          {
            text: 'Run the tests',
            completed: false,
            id: 1
          }
        ],
        deleteTodo({
          id: 1
        })
      )
    ).toEqual([
      {
        text: 'Use Redux',
        completed: false,
        id: 0
      }
    ]);
  });

  it('should handle EDIT_TODO', () => {
    expect(
      todosSlice.reducer(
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
        editTodo({
          text: 'Fix the tests',
          id: 1
        })
      )
    ).toEqual([
      {
        text: 'Fix the tests',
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

  it('should handle COMPLETE_TODO', () => {
    expect(
      todosSlice.reducer(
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
        completeTodo({
          id: 1
        })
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

  it('should handle COMPLETE_ALL_TODOS', () => {
    expect(
      todosSlice.reducer(
        [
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
        ],
        completeAllTodos()
      )
    ).toEqual([
      {
        text: 'Run the tests',
        completed: true,
        id: 1
      },
      {
        text: 'Use Redux',
        completed: true,
        id: 0
      }
    ]);

    // Unmark if all todos are currently completed
    expect(
      todosSlice.reducer(
        [
          {
            text: 'Run the tests',
            completed: true,
            id: 1
          },
          {
            text: 'Use Redux',
            completed: true,
            id: 0
          }
        ],
        completeAllTodos()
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

  it('should handle CLEAR_COMPLETED', () => {
    expect(
      todosSlice.reducer(
        [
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
        ],
        clearCompleted()
      )
    ).toEqual([
      {
        text: 'Use Redux',
        completed: false,
        id: 0
      }
    ]);
  });

  it('should not generate duplicate ids after CLEAR_COMPLETED', () => {
    expect(
      [
        completeTodo({
          id: 0
        }),
        clearCompleted(),
        addTodo({
          text: 'Write more tests'
        })
      ].reduce(todosSlice.reducer, [
        {
          id: 0,
          completed: false,
          text: 'Use Redux'
        },
        {
          id: 1,
          completed: false,
          text: 'Write tests'
        }
      ])
    ).toEqual([
      {
        text: 'Write tests',
        completed: false,
        id: 1
      },
      {
        text: 'Write more tests',
        completed: false,
        id: 2
      }
    ]);
  });
});