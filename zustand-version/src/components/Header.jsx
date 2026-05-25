import { useAppStore } from "../store/useAppStore";
import UserInfo from "./UserInfo";
import CartItemCount from "./CartItemCount";
import ThemeSwitcher from "./ThemeSwitcher";
import { useRenderCount } from "../utils/useRenderCount";

function Header() {
  const user = useAppStore((state) => state.user);
  const items = useAppStore((state) => state.cart.items);
  const toggleCart = useAppStore((state) => state.toggleCart);
  const theme = useAppStore((state) => state.ui.theme);
  const toggleTheme = useAppStore((state) => state.toggleTheme);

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
          onToggleCart={toggleCart}
        />

        <ThemeSwitcher
          theme={theme}
          onToggleTheme={toggleTheme}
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