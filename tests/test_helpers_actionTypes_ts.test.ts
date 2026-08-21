import {
     ADD_TODO,
     REMOVE_TODO,
     TOGGLE_TODO,
     SET_VISIBILITY_FILTER,
     FETCH_TODOS_REQUEST,
     FETCH_TODOS_SUCCESS,
     FETCH_TODOS_FAILURE
   } from './actionTypes';

   describe('actionTypes', () => {
     it('should export correct action type strings', () => {
       expect(ADD_TODO).toBe('ADD_TODO');
       expect(REMOVE_TODO).toBe('REMOVE_TODO');
       expect(TOGGLE_TODO).toBe('TOGGLE_TODO');
       expect(SET_VISIBILITY_FILTER).toBe('SET_VISIBILITY_FILTER');
       expect(FETCH_TODOS_REQUEST).toBe('FETCH_TODOS_REQUEST');
       expect(FETCH_TODOS_SUCCESS).toBe('FETCH_TODOS_SUCCESS');
       expect(FETCH_TODOS_FAILURE).toBe('FETCH_TODOS_FAILURE');
     });
   });