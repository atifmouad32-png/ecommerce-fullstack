import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { api } from "../../api/client";

export const fetchProducts = createAsyncThunk("products/fetch", async (params, { rejectWithValue }) => {
  try { return await api.getProducts(params); }
  catch (e) { return rejectWithValue(e.message); }
});
export const fetchProduct = createAsyncThunk("products/fetchOne", async (id, { rejectWithValue }) => {
  try { return await api.getProduct(id); }
  catch (e) { return rejectWithValue(e.message); }
});

const slice = createSlice({
  name: "products",
  initialState: { list: [], current: null, status: "idle", error: null,
    filters: { search: "", category: "", sort: "" } },
  reducers: {
    setFilters(state, action) { state.filters = { ...state.filters, ...action.payload }; },
  },
  extraReducers: (b) => {
    b.addCase(fetchProducts.pending, (s) => { s.status = "loading"; s.error = null; })
     .addCase(fetchProducts.fulfilled, (s, a) => { s.status = "succeeded"; s.list = a.payload; })
     .addCase(fetchProducts.rejected, (s, a) => { s.status = "failed"; s.error = a.payload; })
     .addCase(fetchProduct.fulfilled, (s, a) => { s.current = a.payload; })
     .addCase(fetchProduct.rejected, (s, a) => { s.error = a.payload; });
  },
});
export const { setFilters } = slice.actions;
export default slice.reducer;
