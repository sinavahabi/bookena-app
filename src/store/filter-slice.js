import { createSlice } from "@reduxjs/toolkit";

const filterSlice = createSlice({
  name: 'filter',
  initialState: { filterType: '' },
  reducers: {
    romance(state) {
      state.filterType = 'ROMANCE';
    },
    science(state) {
      state.filterType = 'SCIENTIFIC';
    },
    selfDevelopment(state) {
      state.filterType = 'SELF_IMPROVE';
    }
  }
});

export const filterActions = filterSlice.actions;
export default filterSlice;
