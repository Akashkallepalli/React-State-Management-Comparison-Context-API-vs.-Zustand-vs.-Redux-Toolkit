function CartItemCount({ count, onToggleCart }) {
  return (
    <button onClick={onToggleCart}>
      Cart ({count})
    </button>
  );
}

export default CartItemCount;