import { useContext } from "react";
import { AppContext } from "../context/AppContext";
import UserInfo from "./UserInfo";
import CartItemCount from "./CartItemCount";
import ThemeSwitcher from "./ThemeSwitcher";
import { useRenderCount } from "../utils/useRenderCount";

function Header() {
  const { state, dispatch } = useContext(AppContext);
  const renderCount = useRenderCount();

  const cartCount = state.cart.items.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  return (
    <header className="header">
      <div className="header-left">
        <UserInfo user={state.user} />
      </div>

      <div className="header-right">
        <CartItemCount
          count={cartCount}
          onToggleCart={() => dispatch({ type: "TOGGLE_CART" })}
        />

        <ThemeSwitcher
          theme={state.ui.theme}
          onToggleTheme={() => dispatch({ type: "TOGGLE_THEME" })}
        />
      </div>

      {import.meta.env.DEV && (
        <small data-testid="render-count" className="render-count">
          {renderCount}
        </small>
      )}
    </header>
  );
}

export default Header;