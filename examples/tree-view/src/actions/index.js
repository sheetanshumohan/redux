// File Path: src/features/tree/treeSlice.ts

import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface TreeState {
  nodes: Record<string, { id: string; children: string[]; count: number }>;
  nextId: number;
}

const initialState: TreeState = {
  nodes: {},
  nextId: 0,
};

const treeSlice = createSlice({
  name: 'tree',
  initialState,
  reducers: {
    increment: (state, action: PayloadAction<string>) => {
      const node = state.nodes[action.payload];
      if (node) {
        node.count += 1;
      }
    },
    createNode: (state) => {
      const nodeId = `new_${state.nextId++}`;
      state.nodes[nodeId] = { id: nodeId, children: [], count: 0 };
    },
    deleteNode: (state, action: PayloadAction<string>) => {
      delete state.nodes[action.payload];
    },
    addChild: (state, action: PayloadAction<{ nodeId: string; childId: string }>) => {
      const { nodeId, childId } = action.payload;
      const node = state.nodes[nodeId];
      if (node) {
        node.children.push(childId);
      }
    },
    removeChild: (state, action: PayloadAction<{ nodeId: string; childId: string }>) => {
      const { nodeId, childId } = action.payload;
      const node = state.nodes[nodeId];
      if (node) {
        node.children = node.children.filter(id => id !== childId);
      }
    },
  },
});

export const { increment, createNode, deleteNode, addChild, removeChild } = treeSlice.actions;

export default treeSlice.reducer;