import { useDispatch } from "react-redux";
import { addToCart } from "../store/cartSlice";
import ProductCard from "./ProductCard";
import { products } from "../data/products";
import { useRenderCount } from "../utils/useRenderCount";

function ProductListPage() {
  const dispatch = useDispatch();
  const renderCount = useRenderCount();

  return (
    <section>
      <div className="product-grid">
        {products.map((product) => (
          <ProductCard
            key={product.productId}
            product={product}
            onAddToCart={(product) =>
              dispatch(addToCart(product))
            }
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