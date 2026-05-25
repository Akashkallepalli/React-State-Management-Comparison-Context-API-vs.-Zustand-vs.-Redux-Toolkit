import { create } from "zustand";

export const useAppStore = create((set) => ({
  cart: {
    items: [],
    isOpen: false
  },

  user: {
    name: "Navya",
    isLoggedIn: true
  },

  ui: {
    theme: "light",
    notification: null
  },

  addToCart: (product) =>
    set((state) => {
      const existingItem = state.cart.items.find(
        (item) => item.productId === product.productId
      );

      let updatedItems;

      if (existingItem) {
        updatedItems = state.cart.items.map((item) =>
          item.productId === product.productId
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        updatedItems = [
          ...state.cart.items,
          {
            ...product,
            quantity: 1
          }
        ];
      }

      return {
        cart: {
          ...state.cart,
          items: updatedItems
        }
      };
    }),

  toggleCart: () =>
    set((state) => ({
      cart: {
        ...state.cart,
        isOpen: !state.cart.isOpen
      }
    })),

  increaseQty: (productId) =>
    set((state) => ({
      cart: {
        ...state.cart,
        items: state.cart.items.map((item) =>
          item.productId === productId
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }
    })),

  decreaseQty: (productId) =>
    set((state) => ({
      cart: {
        ...state.cart,
        items: state.cart.items
          .map((item) =>
            item.productId === productId
              ? { ...item, quantity: item.quantity - 1 }
              : item
          )
          .filter((item) => item.quantity > 0)
      }
    })),

  removeItem: (productId) =>
    set((state) => ({
      cart: {
        ...state.cart,
        items: state.cart.items.filter(
          (item) => item.productId !== productId
        )
      }
    })),

  toggleTheme: () =>
    set((state) => ({
      ui: {
        ...state.ui,
        theme: state.ui.theme === "light" ? "dark" : "light"
      }
    }))
}));