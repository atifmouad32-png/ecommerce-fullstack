import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { api } from "../../api/client";

export const createOrder = createAsyncThunk("orders/create", async (data, { rejectWithValue }) => {
  try { return await api.createOrder(data); }
  catch (e) { return rejectWithValue(e.message); }
});
export const fetchOrders = createAsyncThunk("orders/fetch", async (_, { rejectWithValue }) => {
  try { return await api.getOrders(); }
  catch (e) { return rejectWithValue(e.message); }
});

const slice = createSlice({
  name: "orders",
  initialState: { list: [], lastOrder: null, status: "idle", error: null },
  reducers: { resetLastOrder(state) { state.lastOrder = null; } },
  extraReducers: (b) => {
    b.addCase(createOrder.pending, (s) => { s.status = "loading"; s.error = null; })
     .addCase(createOrder.fulfilled, (s, a) => { s.status = "succeeded"; s.lastOrder = a.payload; })
     .addCase(createOrder.rejected, (s, a) => { s.status = "failed"; s.error = a.payload; })
     .addCase(fetchOrders.fulfilled, (s, a) => { s.list = a.payload; })
     .addCase(fetchOrders.rejected, (s, a) => { s.error = a.payload; });
  },
});
export const { resetLastOrder } = slice.actions;
export default slice.reducer;
