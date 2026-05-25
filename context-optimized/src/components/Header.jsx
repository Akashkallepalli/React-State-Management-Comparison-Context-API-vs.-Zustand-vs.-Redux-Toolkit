import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { UserContext } from "../context/UserContext";
import { UIContext } from "../context/UIContext";
import UserInfo from "./UserInfo";
import CartItemCount from "./CartItemCount";
import ThemeSwitcher from "./ThemeSwitcher";
import { useRenderCount } from "../utils/useRenderCount";

function Header() {
  const { state: cartState, dispatch: cartDispatch } = useContext(CartContext);
  const { state: userState } = useContext(UserContext);
  const { state: uiState, dispatch: uiDispatch } = useContext(UIContext);

  const renderCount = useRenderCount();

  const cartCount = cartState.items.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  return (
    <header className="header">
      <div className="header-left">
        <UserInfo user={userState} />
      </div>

      <div className="header-right">
        <CartItemCount
          count={cartCount}
          onToggleCart={() => cartDispatch({ type: "TOGGLE_CART" })}
        />

        <ThemeSwitcher
          theme={uiState.theme}
          onToggleTheme={() => uiDispatch({ type: "TOGGLE_THEME" })}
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