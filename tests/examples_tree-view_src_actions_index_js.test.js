import { configureStore } from '@reduxjs/toolkit';
import treeReducer, { increment, createNode, deleteNode, addChild, removeChild } from './treeSlice';

describe('treeSlice', () => {
  let store;

  beforeEach(() => {
    store = configureStore({ reducer: treeReducer });
  });

  test('should handle initial state', () => {
    expect(store.getState()).toEqual({ nodes: {}, nextId: 0 });
  });

  test('should handle createNode', () => {
    store.dispatch(createNode());
    expect(store.getState().nodes).toHaveProperty('new_0');
    expect(store.getState().nodes['new_0']).toEqual({ id: 'new_0', children: [], count: 0 });
    expect(store.getState().nextId).toBe(1);
  });

  test('should handle increment', () => {
    store.dispatch(createNode());
    store.dispatch(increment('new_0'));
    expect(store.getState().nodes['new_0'].count).toBe(1);
  });

  test('should handle increment on non-existent node', () => {
    store.dispatch(increment('non_existent'));
    expect(store.getState().nodes).not.toHaveProperty('non_existent');
  });

  test('should handle deleteNode', () => {
    store.dispatch(createNode());
    store.dispatch(deleteNode('new_0'));
    expect(store.getState().nodes).not.toHaveProperty('new_0');
  });

  test('should handle addChild', () => {
    store.dispatch(createNode());
    store.dispatch(createNode());
    store.dispatch(addChild({ nodeId: 'new_0', childId: 'new_1' }));
    expect(store.getState().nodes['new_0'].children).toContain('new_1');
  });

  test('should handle addChild on non-existent node', () => {
    store.dispatch(createNode());
    store.dispatch(addChild({ nodeId: 'non_existent', childId: 'new_0' }));
    expect(store.getState().nodes['new_0'].children).not.toContain('new_0');
  });

  test('should handle removeChild', () => {
    store.dispatch(createNode());
    store.dispatch(createNode());
    store.dispatch(addChild({ nodeId: 'new_0', childId: 'new_1' }));
    store.dispatch(removeChild({ nodeId: 'new_0', childId