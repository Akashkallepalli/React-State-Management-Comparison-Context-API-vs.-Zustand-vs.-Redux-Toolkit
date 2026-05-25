import ProductCard from "./ProductCard";
import { products } from "../data/products";
import { useAppStore } from "../store/useAppStore";
import { useRenderCount } from "../utils/useRenderCount";

function ProductListPage() {
  const addToCart = useAppStore((state) => state.addToCart);
  const renderCount = useRenderCount();

  return (
    <section>
      <div className="product-grid">
        {products.map((product) => (
          <ProductCard
            key={product.productId}
            product={product}
            onAddToCart={addToCart}
          />
        ))}
      </div>

      {import.meta.env.DEV && (
        <small data-testid="render-count" className="render-count">
          {renderCount}
        </small>
      )}
    </section>
  );
}

export default ProductListPage;