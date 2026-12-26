import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./cartSlice";

const CART_STORAGE_KEY = "e-printing-store-cart";

export const createAppStore = () =>
  configureStore({
    reducer: {
      cart: cartReducer,
    },
  });

const loadCart = () => {
  try {
    const serializedCart = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!serializedCart) {
      return undefined;
    }

    const cart = JSON.parse(serializedCart);
    if (!cart || !Array.isArray(cart.items)) {
      throw new Error("Saved cart data has an invalid format.");
    }

    return { cart: { items: cart.items } };
  } catch (error) {
    console.error("Unable to restore the saved cart.", error);
    return undefined;
  }
};

const store = configureStore({
  reducer: {
    cart: cartReducer,
  },
  preloadedState: loadCart(),
});

store.subscribe(() => {
  try {
    window.localStorage.setItem(
      CART_STORAGE_KEY,
      JSON.stringify(store.getState().cart),
    );
  } catch (error) {
    console.error("Unable to save the cart.", error);
  }
});

export default store;
