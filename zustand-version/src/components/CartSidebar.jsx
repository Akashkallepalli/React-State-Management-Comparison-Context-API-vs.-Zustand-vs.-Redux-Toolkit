import { useAppStore } from "../store/useAppStore";
import CartItem from "./CartItem";
import CartSummary from "./CartSummary";
import { useRenderCount } from "../utils/useRenderCount";

function CartSidebar() {
  const isOpen = useAppStore((state) => state.cart.isOpen);
  const items = useAppStore((state) => state.cart.items);
  const toggleCart = useAppStore((state) => state.toggleCart);
  const increaseQty = useAppStore((state) => state.increaseQty);
  const decreaseQty = useAppStore((state) => state.decreaseQty);
  const removeItem = useAppStore((state) => state.removeItem);

  const renderCount = useRenderCount();

  if (!isOpen) return null;

  return (
    <aside className="cart-sidebar">
      <button onClick={toggleCart}>
        Close
      </button>

      <h2 style={{ margin: "16px 0" }}>Shopping Cart</h2>

      {items.length === 0 ? (
        <p>Cart is empty</p>
      ) : (
        items.map((item) => (
          <CartItem
            key={item.productId}
            item={item}
            onIncrease={increaseQty}
            onDecrease={decreaseQty}
            onRemove={removeItem}
          />
        ))
      )}

      <CartSummary items={items} />

      {import.meta.env.DEV && (
        <small data-testid="render-count" className="render-count">
          {renderCount}
        </small>
      )}
    </aside>
  );
}

export default CartSidebar;