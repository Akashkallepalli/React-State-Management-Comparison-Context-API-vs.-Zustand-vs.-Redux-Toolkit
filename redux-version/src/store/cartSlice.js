import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: [],
  isOpen: false
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart(state, action) {
      const existingItem = state.items.find(
        (item) => item.productId === action.payload.productId
      );

      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.items.push({
          ...action.payload,
          quantity: 1
        });
      }
    },

    toggleCart(state) {
      state.isOpen = !state.isOpen;
    },

    increaseQty(state, action) {
      const item = state.items.find(
        (item) => item.productId === action.payload
      );

      if (item) {
        item.quantity += 1;
      }
    },

    decreaseQty(state, action) {
      const item = state.items.find(
        (item) => item.productId === action.payload
      );

      if (item) {
        item.quantity -= 1;
        state.items = state.items.filter(
          (item) => item.quantity > 0
        );
      }
    },

    removeItem(state, action) {
      state.items = state.items.filter(
        (item) => item.productId !== action.payload
      );
    }
  }
});

export const {
  addToCart,
  toggleCart,
  increaseQty,
  decreaseQty,
  removeItem
} = cartSlice.actions;

export default cartSlice.reducer;