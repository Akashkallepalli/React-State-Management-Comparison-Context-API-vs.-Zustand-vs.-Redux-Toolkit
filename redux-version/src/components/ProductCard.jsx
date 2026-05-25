import { useRenderCount } from "../utils/useRenderCount";

function ProductCard({ product, onAddToCart }) {
  const renderCount = useRenderCount();

  return (
    <div className="card product-card">
      <h3>{product.name}</h3>
      <p>{product.description}</p>
      <div className="price">₹{product.price}</div>

      <button onClick={() => onAddToCart(product)}>
        Add to Cart
      </button>

      {import.meta.env.DEV && (
        <small data-testid="render-count" className="render-count">
          {renderCount}
        </small>
      )}
    </div>
  );
}

export default ProductCard;