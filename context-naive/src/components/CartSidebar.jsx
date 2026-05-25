import { useContext } from "react";
import { AppContext } from "../context/AppContext";
import CartItem from "./CartItem";
import CartSummary from "./CartSummary";
import { useRenderCount } from "../utils/useRenderCount";

function CartSidebar() {
  const { state, dispatch } = useContext(AppContext);
  const renderCount = useRenderCount();

  if (!state.cart.isOpen) return null;

  return (
    <aside className="cart-sidebar">
      <button onClick={() => dispatch({ type: "TOGGLE_CART" })}>
        Close
      </button>

      <h2 style={{ margin: "16px 0" }}>Shopping Cart</h2>

      {state.cart.items.length === 0 ? (
        <p>Cart is empty</p>
      ) : (
        state.cart.items.map((item) => (
          <CartItem
            key={item.productId}
            item={item}
            onIncrease={(id) =>
              dispatch({
                type: "INCREASE_QTY",
                payload: id
              })
            }
            onDecrease={(id) =>
              dispatch({
                type: "DECREASE_QTY",
                payload: id
              })
            }
            onRemove={(id) =>
              dispatch({
                type: "REMOVE_ITEM",
                payload: id
              })
            }
          />
        ))
      )}

      <CartSummary items={state.cart.items} />

      {import.meta.env.DEV && (
        <small data-testid="render-count" className="render-count">
          {renderCount}
        </small>
      )}
    </aside>
  );
}

export default CartSidebar;