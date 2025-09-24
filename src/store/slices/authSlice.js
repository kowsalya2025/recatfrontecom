import { createSlice } from "@reduxjs/toolkit";

const token = localStorage.getItem("access_token");
const user = token
  ? JSON.parse(localStorage.getItem("user") || "null")
  : null;

const authSlice = createSlice({
  name: "auth",
  initialState: { token, user },
  reducers: {
    loginSuccess(state, action) {
      state.token = action.payload.token;
      state.user = action.payload.user;
      localStorage.setItem("access_token", action.payload.token);
      localStorage.setItem("user", JSON.stringify(action.payload.user));
    },
    logout(state) {
      state.token = null;
      state.user = null;
      localStorage.removeItem("access_token");
      localStorage.removeItem("user");
    },
  },
});

export const { loginSuccess, logout } = authSlice.actions;

export default authSlice.reducer;

