import { createSlice } from "@reduxjs/toolkit";

const filterSlice = createSlice({
  name: 'filter',
  initialState: { filterType: '' },
  reducers: {
    romance(state) {
      state.filterType = 'رمان';
    },
    science(state) {
      state.filterType = 'علمی';
    },
    selfDevelopment(state) {
      state.filterType = 'خودسازی';
    }
  }
});

export const filterActions = filterSlice.actions;
export default filterSlice;
