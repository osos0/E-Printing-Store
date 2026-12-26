import { createSlice, nanoid } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",
  initialState: { items: [] },
  reducers: {
    addCartItem: {
      reducer(state, action) {
        state.items.push(action.payload);
      },
      prepare(item) {
        return { payload: { ...item, id: nanoid() } };
      },
    },
    removeCartItem(state, action) {
      state.items = state.items.filter((item) => item.id !== action.payload);
    },
    updateCartItemQuantity(state, action) {
      const item = state.items.find(({ id }) => id === action.payload.id);
      if (item && Number.isInteger(action.payload.quantity)) {
        item.quantity = Math.max(1, action.payload.quantity);
      }
    },
    clearCart(state) {
      state.items = [];
    },
  },
});

export const {
  addCartItem,
  clearCart,
  removeCartItem,
  updateCartItemQuantity,
} = cartSlice.actions;
export const selectCartItems = (state) => state.cart.items;
export const selectCartCount = (state) =>
  selectCartItems(state).reduce((total, item) => total + item.quantity, 0);
export const selectCartTotal = (state) =>
  selectCartItems(state).reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

export default cartSlice.reducer;
