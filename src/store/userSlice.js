import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  isLoggedIn: false,
  loading: true,
  userInfo: null, // will hold { uid, email, displayName, photoURL } etc.
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setUser: (state, action) => {
      state.userInfo = action.payload; // store user data
      state.isLoggedIn = true; // mark as logged in
      state.loading = false;
    },
    clearUser: (state) => {
      state.userInfo = null; // clear user data
      state.isLoggedIn = false; // mark as logged out
      state.loading = false;
    },
   
  },
});

export const { setUser, clearUser } = userSlice.actions;
export default userSlice.reducer;
