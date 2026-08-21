// File Path: src/features/treeView/treeViewSlice.ts

import { createSlice, PayloadAction, createAsyncThunk } from '@reduxjs/toolkit';
import { RootState } from '../../app/store';

interface Node {
  id: string;
  counter: number;
  childIds: string[];
}

interface TreeViewState {
  [key: string]: Node;
}

interface AddChildPayload {
  nodeId: string;
  childId: string;
}

interface RemoveChildPayload {
  nodeId: string;
  childId: string;
}

interface CreateNodePayload {
  nodeId: string;
}

interface DeleteNodePayload {
  nodeId: string;
}

const initialState: TreeViewState = {};

const getAllDescendantIds = (state: TreeViewState, nodeId: string): string[] =>
  state[nodeId].childIds.reduce(
    (acc, childId) => [...acc, childId, ...getAllDescendantIds(state, childId)],
    [] as string[]
  );

const treeViewSlice = createSlice({
  name: 'treeView',
  initialState,
  reducers: {
    increment: (state, action: PayloadAction<{ nodeId: string }>) => {
      const node = state[action.payload.nodeId];
      if (node) {
        node.counter += 1;
      }
    },
    addChild: (state, action: PayloadAction<AddChildPayload>) => {
      const node = state[action.payload.nodeId];
      if (node) {
        node.childIds.push(action.payload.childId);
      }
    },
    removeChild: (state, action: PayloadAction<RemoveChildPayload>) => {
      const node = state[action.payload.nodeId];
      if (node) {
        node.childIds = node.childIds.filter(id => id !== action.payload.childId);
      }
    },
    createNode: (state, action: PayloadAction<CreateNodePayload>) => {
      const { nodeId } = action.payload;
      state[nodeId] = {
        id: nodeId,
        counter: 0,
        childIds: []
      };
    },
    deleteNode: (state, action: PayloadAction<DeleteNodePayload>) => {
      const { nodeId } = action.payload;
      const descendantIds = getAllDescendantIds(state, nodeId);
      [nodeId, ...descendantIds].forEach(id => {
        delete state[id];
      });
    }
  }
});

export const {
  increment,
  addChild,
  removeChild,
  createNode,
  deleteNode
} = treeViewSlice.actions;

export const selectNodeById = (state: RootState, nodeId: string) => state.treeView[nodeId];

export default treeViewSlice.reducer;