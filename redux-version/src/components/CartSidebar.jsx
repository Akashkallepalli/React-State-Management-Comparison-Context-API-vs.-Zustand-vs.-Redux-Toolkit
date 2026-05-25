import { useSelector, useDispatch } from "react-redux";
import {
  toggleCart,
  increaseQty,
  decreaseQty,
  removeItem
} from "../store/cartSlice";

import CartItem from "./CartItem";
import CartSummary from "./CartSummary";
import { useRenderCount } from "../utils/useRenderCount";

function CartSidebar() {
  const isOpen = useSelector((state) => state.cart.isOpen);
  const items = useSelector((state) => state.cart.items);

  const dispatch = useDispatch();
  const renderCount = useRenderCount();

  if (!isOpen) return null;

  return (
    <aside className="cart-sidebar">
      <button onClick={() => dispatch(toggleCart())}>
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
            onIncrease={(id) => dispatch(increaseQty(id))}
            onDecrease={(id) => dispatch(decreaseQty(id))}
            onRemove={(id) => dispatch(removeItem(id))}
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