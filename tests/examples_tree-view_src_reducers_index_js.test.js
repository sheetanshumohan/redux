import { configureStore } from '@reduxjs/toolkit';
import treeViewReducer, {
  increment,
  addChild,
  removeChild,
  createNode,
  deleteNode,
  selectNodeById
} from './treeViewSlice';

describe('treeViewSlice', () => {
  let store;

  beforeEach(() => {
    store = configureStore({ reducer: { treeView: treeViewReducer } });
  });

  test('should handle initial state', () => {
    expect(store.getState().treeView).toEqual({});
  });

  test('should handle createNode', () => {
    store.dispatch(createNode({ nodeId: 'node1' }));
    expect(store.getState().treeView).toEqual({
      node1: { id: 'node1', counter: 0, childIds: [] }
    });
  });

  test('should handle increment', () => {
    store.dispatch(createNode({ nodeId: 'node1' }));
    store.dispatch(increment({ nodeId: 'node1' }));
    expect(store.getState().treeView.node1.counter).toBe(1);
  });

  test('should handle addChild', () => {
    store.dispatch(createNode({ nodeId: 'node1' }));
    store.dispatch(createNode({ nodeId: 'node2' }));
    store.dispatch(addChild({ nodeId: 'node1', childId: 'node2' }));
    expect(store.getState().treeView.node1.childIds).toContain('node2');
  });

  test('should handle removeChild', () => {
    store.dispatch(createNode({ nodeId: 'node1' }));
    store.dispatch(createNode({ nodeId: 'node2' }));
    store.dispatch(addChild({ nodeId: 'node1', childId: 'node2' }));
    store.dispatch(removeChild({ nodeId: 'node1', childId: 'node2' }));
    expect(store.getState().treeView.node1.childIds).not.toContain('node2');
  });

  test('should handle deleteNode', () => {
    store.dispatch(createNode({ nodeId: 'node1' }));
    store.dispatch(createNode({ nodeId: 'node2' }));
    store.dispatch(addChild({ nodeId: 'node1', childId: 'node2' }));
    store.dispatch(deleteNode({ nodeId: 'node1' }));
    expect(store.getState().treeView).toEqual({});
  });

  test('should select node by id', () => {
    store.dispatch(createNode({ nodeId: 'node1' }));
    const node = selectNodeById(store.getState(), 'node1');
    expect(node).toEqual({ id: 'node1', counter: 0, childIds: [] });
  });

  test('should not increment non-existent node', () => {
    store.dispatch(increment({ nodeId: 'nonExistentNode' }));
    expect(store.getState().treeView).toEqual({});
  });

  test('should not add child to non-existent node', () => {
    store.dispatch(addChild({ nodeId: 'nonExistentNode', childId: 'node2' }));
    expect(store.getState().treeView).toEqual({});
  });

  test('should not remove child from non-existent node', () => {
    store.dispatch(removeChild({ nodeId: 'nonExistentNode', childId: 'node2' }));
    expect(store.getState().treeView).toEqual({});
  });

  test('should not delete non-existent node', () => {
    store.dispatch(deleteNode