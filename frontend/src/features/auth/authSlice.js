import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { api } from "../../api/client";

export const loginUser = createAsyncThunk("auth/login", async ({ email, password }, { rejectWithValue }) => {
  try { return await api.login(email, password); }
  catch (e) { return rejectWithValue(e.message); }
});

const savedUser = JSON.parse(localStorage.getItem("user") || "null");
const slice = createSlice({
  name: "auth",
  initialState: { user: savedUser, token: localStorage.getItem("token"), status: "idle", error: null },
  reducers: {
    logout(state) {
      state.user = null; state.token = null;
      localStorage.removeItem("user"); localStorage.removeItem("token");
    },
  },
  extraReducers: (b) => {
    b.addCase(loginUser.pending, (s) => { s.status = "loading"; s.error = null; })
     .addCase(loginUser.fulfilled, (s, a) => {
       s.status = "succeeded"; s.user = a.payload.user; s.token = a.payload.token;
       localStorage.setItem("user", JSON.stringify(a.payload.user));
       localStorage.setItem("token", a.payload.token);
     })
     .addCase(loginUser.rejected, (s, a) => { s.status = "failed"; s.error = a.payload; });
  },
});
export const { logout } = slice.actions;
export default slice.reducer;
