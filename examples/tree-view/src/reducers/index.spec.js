import { configureStore } from '@reduxjs/toolkit';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import deepFreeze from 'deep-freeze';

// Define the initial state and types
interface Node {
  id: string;
  counter: number;
  childIds: string[];
}

type NodesState = Record<string, Node>;

const initialState: NodesState = {};

// Create a slice for nodes
const nodesSlice = createSlice({
  name: 'nodes',
  initialState,
  reducers: {
    increment: (state, action: PayloadAction<string>) => {
      const node = state[action.payload];
      if (node) {
        node.counter += 1;
      }
    },
    createNode: (state, action: PayloadAction<{ nodeId: string }>) => {
      const { nodeId } = action.payload;
      state[nodeId] = { id: nodeId, counter: 0, childIds: [] };
    },
    deleteNode: (state, action: PayloadAction<string>) => {
      const nodeId = action.payload;
      delete state[nodeId];
      Object.values(state).forEach(node => {
        node.childIds = node.childIds.filter(id => id !== nodeId);
      });
    },
    addChild: (state, action: PayloadAction<{ parentId: string; childId: string }>) => {
      const { parentId, childId } = action.payload;
      const parentNode = state[parentId];
      if (parentNode && !parentNode.childIds.includes(childId)) {
        parentNode.childIds.push(childId);
      }
    },
    removeChild: (state, action: PayloadAction<{ parentId: string; childId: string }>) => {
      const { parentId, childId } = action.payload;
      const parentNode = state[parentId];
      if (parentNode) {
        parentNode.childIds = parentNode.childIds.filter(id => id !== childId);
      }
    }
  }
});

// Export actions
export const { increment, createNode, deleteNode, addChild, removeChild } = nodesSlice.actions;

// Configure store
const store = configureStore({
  reducer: {
    nodes: nodesSlice.reducer
  }
});

// Test cases
describe('nodesSlice reducer', () => {
  it('should provide the initial state', () => {
    expect(nodesSlice.reducer(undefined, { type: 'unknown' })).toEqual({});
  });

  it('should handle increment action', () => {
    const stateBefore: NodesState = {
      node_0: {
        id: 'node_0',
        counter: 0,
        childIds: []
      }
    };
    const action = increment('node_0');
    const stateAfter: NodesState = {
      node_0: {
        id: 'node_0',
        counter: 1,
        childIds: []
      }
    };

    deepFreeze(stateBefore);
    deepFreeze(action);

    expect(nodesSlice.reducer(stateBefore, action)).toEqual(stateAfter);
  });

  it('should handle createNode action', () => {
    const stateBefore: NodesState = {};
    const action = createNode({ nodeId: 'node_1' });
    const stateAfter: NodesState = {
      node_1: {
        id: 'node_1',
        counter: 0,
        childIds: []
      }
    };

    deepFreeze(stateBefore);
    deepFreeze(action);

    expect(nodesSlice.reducer(stateBefore, action)).toEqual(stateAfter);
  });

  it('should handle deleteNode action', () => {
    const stateBefore: NodesState = {
      node_0: {
        id: 'node_0',
        counter: 0,
        childIds: ['node_1']
      },
      node_1: {
        id: 'node_1',
        counter: 0,
        childIds: []
      },
      node_2: {
        id: 'node_2',
        counter: 0,
        childIds: ['node_3', 'node_4']
      },
      node_3: {
        id: 'node_3',
        counter: 0,
        childIds: []
      },
      node_4: {
        id: 'node_4',
        counter: 0,
        childIds: []
      }
    };
    const action = deleteNode('node_2');
    const stateAfter: NodesState = {
      node_0: {
        id: 'node_0',
        counter: 0,
        childIds: ['node_1']
      },
      node_1: {
        id: 'node_1',
        counter: 0,
        childIds: []
      }
    };

    deepFreeze(stateBefore);
    deepFreeze(action);

    expect(nodesSlice.reducer(stateBefore, action)).toEqual(stateAfter);
  });

  it('should handle addChild action', () => {
    const stateBefore: NodesState = {
      node_0: {
        id: 'node_0',
        counter: 0,
        childIds: []
      },
      node_1: {
        id: 'node_1',
        counter: 0,
        childIds: []
      }
    };
    const action = addChild({ parentId: 'node_0', childId: 'node_1' });
    const stateAfter: NodesState = {
      node_0: {
        id: 'node_0',
        counter: 0,
        childIds: ['node_1']
      },
      node_1: {
        id: 'node_1',
        counter: 0,
        childIds: []
      }
    };

    deepFreeze(stateBefore);
    deepFreeze(action);

    expect(nodesSlice.reducer(stateBefore, action)).toEqual(stateAfter);
  });

  it('should handle removeChild action', () => {
    const stateBefore: NodesState = {
      node_0: {
        id: 'node_0',
        counter: 0,
        childIds: ['node_1']
      },
      node_1: {
        id: 'node_1',
        counter: 0,
        childIds: []
      }
    };
    const action = removeChild({ parentId: 'node_0', childId: 'node_1' });
    const stateAfter: NodesState = {
      node_0: {
        id: 'node_0',
        counter: 0,
        childIds: []
      },
      node_1: {
        id: 'node_1',
        counter: 0,
        childIds: []
      }
    };

    deepFreeze(stateBefore);
    deepFreeze(action);

    expect(nodesSlice.reducer(stateBefore, action)).toEqual(stateAfter);
  });
});