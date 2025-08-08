// src/slices/cartSlice.js
import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",
  initialState: { items: [] },
  reducers: {
    addItem: (state, action) => {
      const newItem = action.payload;
      const newId =
        newItem?.card?.info?.id ?? newItem?.id ?? newItem?.card?.info?.name;
      if (!newId) return;

      const existing = state.items.find(
        (it) =>
          (it.card?.info?.id ?? it.id ?? it.card?.info?.name) === newId
      );

      if (existing) {
        existing.quantity = (existing.quantity || 1) + 1;
      } else {
        state.items.push({ ...newItem, quantity: 1 });
      }
    },

    increaseQuantity: (state, action) => {
      const id = action.payload;
      const item = state.items.find(
        (it) =>
          (it.card?.info?.id ?? it.id ?? it.card?.info?.name) === id
      );
      if (item) item.quantity = (item.quantity || 1) + 1;
    },

    decreaseQuantity: (state, action) => {
      const id = action.payload;
      const item = state.items.find(
        (it) =>
          (it.card?.info?.id ?? it.id ?? it.card?.info?.name) === id
      );
      if (!item) return;
      if ((item.quantity || 1) > 1) {
        item.quantity -= 1;
      } else {
        state.items = state.items.filter(
          (it) =>
            (it.card?.info?.id ?? it.id ?? it.card?.info?.name) !== id
        );
      }
    },
    removeItem: (state, action) => {
      const id = action.payload;
      state.items = state.items.filter(
        (it) =>
          (it.card?.info?.id ?? it.id ?? it.card?.info?.name) !== id
      );
    },

    clearCart: (state) => {
      state.items = [];
    },
  },
});

export const {
  addItem,
  increaseQuantity,
  decreaseQuantity,
  removeItem,
  clearCart,
} = cartSlice.actions;
export default cartSlice.reducer;
