import { createSlice } from "@reduxjs/toolkit";
import { decryption } from "../token/token";

const userSlice = createSlice({
  name: 'currentUser',
  initialState: {
    id: null,
    firstName: null,
    lastName: null,
    mobileNumber: Number(decryption('B7BE2BFB64C56BD3', 'umn')) || null,
    role: null
  },
  reducers: {
    loggedIn(state, action) {
      state.id = action.payload.id;
      state.firstName = action.payload.firstName;
      state.lastName = action.payload.lastName;
      state.mobileNumber = action.payload.mobileNumber;
      state.role = action.payload.role;
    },
    loggedOut(state) {
      state.id = null;
      state.firstName = null;
      state.lastName = null;
      state.mobileNumber = null;
      state.role = null;
    }
  }
});

export const userActions = userSlice.actions;
export default userSlice;