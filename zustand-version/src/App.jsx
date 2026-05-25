import { useEffect } from "react";
import { useAppStore } from "./store/useAppStore";
import Header from "./components/Header";
import ProductListPage from "./components/ProductListPage";
import CartSidebar from "./components/CartSidebar";

function App() {
  const theme = useAppStore((state) => state.ui.theme);

  useEffect(() => {
    document.body.className = theme === "dark" ? "dark" : "";
  }, [theme]);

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

export default App;