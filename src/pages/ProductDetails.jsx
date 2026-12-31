
import { Link, useParams } from "react-router-dom";
import { ShoppingCart } from "lucide-react";
import AnimatedHeart from "../components/AnimatedHeart";
import {
  getProductById,
  getRelatedProducts
} from "../services/productService";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import ProductGrid from "../components/ProductGrid";

export default function ProductDetails() {
  const { id } = useParams();
  const product = getProductById(id);

  const { addToCart, cart } = useCart();
  const { toggleWishlist, isWishlisted } = useWishlist();

  if (!product) {
    return (
      <main className="container empty">
        <h2>Product not found</h2>
        <Link to="/products" className="primary-btn">
          Back to shopping
        </Link>
      </main>
    );
  }

  const related = getRelatedProducts(product);
  const saved = isWishlisted(product.id);
  const quantity = cart.find(item => item.id === product.id)?.quantity || 0;

  return (
    <main className="container">
      <div className="detail">
        <div className="detail-image">
          <img src={product.image} alt={product.name} />
        </div>

        <div className="detail-info">
          <span className="muted">{product.category}</span>

          <h1>{product.name}</h1>

          <span className="rating">
            ★ {product.rating} / 5
          </span>

          <p>{product.description}</p>

          <div className="price">
            ₹{product.price.toLocaleString("en-IN")}
          </div>

          <div style={{ display: "flex", gap: 12, marginTop: 25 }}>
            <button
              className={`primary-btn${quantity ? " in-cart" : ""}`}
              onClick={() => addToCart(product)}
            >
              <ShoppingCart size={18} />
              {quantity ? `Add to cart (${quantity} in cart)` : "Add to cart"}
            </button>

            <button
              className={`secondary-btn${saved ? " is-saved" : ""}`}
              onClick={() => toggleWishlist(product)}
              aria-pressed={saved}
            >
              <AnimatedHeart filled={saved} />
              {saved ? "Saved" : "Wishlist"}
            </button>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <>
          <div className="section-head">
            <h2>You may also like</h2>
          </div>

          <ProductGrid products={related} />
        </>
      )}
    </main>
  );
}
