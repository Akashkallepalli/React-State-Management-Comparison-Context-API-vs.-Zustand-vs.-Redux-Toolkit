import { useContext, useEffect } from "react";
import { AppProvider, AppContext } from "./context/AppContext";
import Header from "./components/Header";
import ProductListPage from "./components/ProductListPage";
import CartSidebar from "./components/CartSidebar";

function AppContent() {
  const { state } = useContext(AppContext);

  useEffect(() => {
    document.body.className = state.ui.theme === "dark" ? "dark" : "";
  }, [state.ui.theme]);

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
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;