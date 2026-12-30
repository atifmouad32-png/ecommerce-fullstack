import { createSlice } from "@reduxjs/toolkit";

// Panier persisté dans localStorage : il survit au rechargement de la page.
const saved = JSON.parse(localStorage.getItem("cart") || "[]");
const persist = (items) => localStorage.setItem("cart", JSON.stringify(items));

const slice = createSlice({
  name: "cart",
  initialState: { items: saved },
  reducers: {
    addToCart(state, { payload: product }) {
      const line = state.items.find((i) => i.productId === product._id);
      if (line) line.quantity = Math.min(line.quantity + 1, product.stock);
      else state.items.push({ productId: product._id, name: product.name, price: product.price, image: product.image, stock: product.stock, quantity: 1 });
      persist(state.items);
    },
    updateQuantity(state, { payload: { productId, quantity } }) {
      const line = state.items.find((i) => i.productId === productId);
      if (line) line.quantity = Math.max(1, Math.min(quantity, line.stock));
      persist(state.items);
    },
    removeFromCart(state, { payload: productId }) {
      state.items = state.items.filter((i) => i.productId !== productId);
      persist(state.items);
    },
    clearCart(state) { state.items = []; persist(state.items); },
  },
});
export const { addToCart, updateQuantity, removeFromCart, clearCart } = slice.actions;
export const selectCartTotal = (s) => s.cart.items.reduce((t, i) => t + i.price * i.quantity, 0);
export const selectCartCount = (s) => s.cart.items.reduce((t, i) => t + i.quantity, 0);
export default slice.reducer;
