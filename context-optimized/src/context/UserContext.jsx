import { createContext, useReducer } from "react";

export const UserContext = createContext();

const initialUserState = {
  name: "Navya",
  isLoggedIn: true
};

function userReducer(state) {
  return state;
}

export function UserProvider({ children }) {
  const [state, dispatch] = useReducer(userReducer, initialUserState);

  return (
    <UserContext.Provider value={{ state, dispatch }}>
      {children}
    </UserContext.Provider>
  );
}