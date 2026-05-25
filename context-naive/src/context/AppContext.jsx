import { createContext, useReducer } from "react";

export const AppContext = createContext();

const initialState = {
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
  }
};

function appReducer(state, action) {
  switch (action.type) {
    case "ADD_TO_CART": {
      const existingItem = state.cart.items.find(
        (item) => item.productId === action.payload.productId
      );

      let updatedItems;

      if (existingItem) {
        updatedItems = state.cart.items.map((item) =>
          item.productId === action.payload.productId
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        updatedItems = [
          ...state.cart.items,
          {
            ...action.payload,
            quantity: 1
          }
        ];
      }

      return {
        ...state,
        cart: {
          ...state.cart,
          items: updatedItems
        }
      };
    }

    case "TOGGLE_CART":
      return {
        ...state,
        cart: {
          ...state.cart,
          isOpen: !state.cart.isOpen
        }
      };

    case "INCREASE_QTY":
      return {
        ...state,
        cart: {
          ...state.cart,
          items: state.cart.items.map((item) =>
            item.productId === action.payload
              ? { ...item, quantity: item.quantity + 1 }
              : item
          )
        }
      };

    case "DECREASE_QTY":
      return {
        ...state,
        cart: {
          ...state.cart,
          items: state.cart.items
            .map((item) =>
              item.productId === action.payload
                ? { ...item, quantity: item.quantity - 1 }
                : item
            )
            .filter((item) => item.quantity > 0)
        }
      };

    case "REMOVE_ITEM":
      return {
        ...state,
        cart: {
          ...state.cart,
          items: state.cart.items.filter(
            (item) => item.productId !== action.payload
          )
        }
      };

    case "TOGGLE_THEME":
      return {
        ...state,
        ui: {
          ...state.ui,
          theme: state.ui.theme === "light" ? "dark" : "light"
        }
      };

    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}