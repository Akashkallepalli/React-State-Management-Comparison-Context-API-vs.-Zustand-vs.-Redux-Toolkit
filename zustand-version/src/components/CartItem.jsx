import { useRenderCount } from "../utils/useRenderCount";

function CartItem({
  item,
  onIncrease,
  onDecrease,
  onRemove
}) {
  const renderCount = useRenderCount();

  return (
    <div className="cart-item">
      <h4>{item.name}</h4>
      <p>₹{item.price}</p>
      <p>Qty: {item.quantity}</p>

      <div className="actions">
        <button onClick={() => onIncrease(item.productId)}>+</button>
        <button onClick={() => onDecrease(item.productId)}>-</button>
        <button onClick={() => onRemove(item.productId)}>Remove</button>
      </div>

      {import.meta.env.DEV && (
        <small data-testid="render-count" className="render-count">
          {renderCount}
        </small>
      )}
    </div>
  );
}

export default CartItem;