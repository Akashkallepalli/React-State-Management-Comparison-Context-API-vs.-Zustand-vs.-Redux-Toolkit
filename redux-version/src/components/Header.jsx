import { useSelector, useDispatch } from "react-redux";
import { toggleCart } from "../store/cartSlice";
import { toggleTheme } from "../store/uiSlice";
import UserInfo from "./UserInfo";
import CartItemCount from "./CartItemCount";
import ThemeSwitcher from "./ThemeSwitcher";
import { useRenderCount } from "../utils/useRenderCount";

function Header() {
  const user = useSelector((state) => state.user);
  const items = useSelector((state) => state.cart.items);
  const theme = useSelector((state) => state.ui.theme);

  const dispatch = useDispatch();
  const renderCount = useRenderCount();

  const cartCount = items.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  return (
    <header className="header">
      <div className="header-left">
        <UserInfo user={user} />
      </div>

      <div className="header-right">
        <CartItemCount
          count={cartCount}
          onToggleCart={() => dispatch(toggleCart())}
        />

        <ThemeSwitcher
          theme={theme}
          onToggleTheme={() => dispatch(toggleTheme())}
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