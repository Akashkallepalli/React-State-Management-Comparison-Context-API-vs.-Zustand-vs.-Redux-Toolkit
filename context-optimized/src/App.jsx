import { useContext, useEffect } from "react";
import { CartProvider } from "./context/CartContext";
import { UserProvider } from "./context/UserContext";
import { UIProvider, UIContext } from "./context/UIContext";
import Header from "./components/Header";
import ProductListPage from "./components/ProductListPage";
import CartSidebar from "./components/CartSidebar";

function AppContent() {
  const { state } = useContext(UIContext);

  useEffect(() => {
    document.body.className = state.theme === "dark" ? "dark" : "";
  }, [state.theme]);

  return (
    <div className="app">
      <div className="container">
        <Header />
        <ProductListPage />
      </div>

      <CartSidebar />
    </div>
  );
}

function App() {
  return (
    <UserProvider>
      <UIProvider>
        <CartProvider>
          <AppContent />
        </CartProvider>
      </UIProvider>
    </UserProvider>
  );
}

export default App;