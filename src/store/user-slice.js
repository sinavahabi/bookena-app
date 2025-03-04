import { createSlice } from "@reduxjs/toolkit";

const userSlice = createSlice({
  name: 'currentUser',
  initialState: {
    id: null,
    firstName: null,
    lastName: null,
    mobileNumber: null,
    role: null,
    imgUrl: null,
    isAuthenticated: false
  },
  reducers: {
    getCurrentUser(state, action) {
      state.id = action.payload.id;
      state.firstName = action.payload.firstName;
      state.lastName = action.payload.lastName;
      state.mobileNumber = action.payload.mobileNumber;
      state.role = action.payload.role;
      state.imgUrl = action.payload.imgUrl;
      state.isAuthenticated = true;
    },
    loggedOut(state) {
      state.id = null;
      state.firstName = null;
      state.lastName = null;
      state.mobileNumber = null;
      state.role = null;
      state.imgUrl = null;
      state.isAuthenticated = false;
    },
    loggedIn(state) {
      state.isAuthenticated = true;
    }
  }
});

export const userActions = userSlice.actions;
export default userSlice;