import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import ProductCard from "./ProductCard";
import { products } from "../data/products";
import { useRenderCount } from "../utils/useRenderCount";

function ProductListPage() {
  const { dispatch } = useContext(CartContext);
  const renderCount = useRenderCount();

  return (
    <section>
      <div className="product-grid">
        {products.map((product) => (
          <ProductCard
            key={product.productId}
            product={product}
            onAddToCart={(product) =>
              dispatch({
                type: "ADD_TO_CART",
                payload: product
              })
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