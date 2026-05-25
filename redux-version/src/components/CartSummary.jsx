function CartSummary({ items }) {
  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="summary">
      Subtotal: ₹{subtotal}
    </div>
  );
}

export default CartSummary;