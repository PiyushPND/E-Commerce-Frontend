
import { Link } from "react-router-dom";
import { ShoppingCart } from "lucide-react";
import AnimatedHeart from "./AnimatedHeart";
import QuantityControls from "./QuantityControls";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";

export default function ProductCard({ product }) {
  const { addToCart, cart } = useCart();
  const { toggleWishlist, isWishlisted } = useWishlist();

  const saved = isWishlisted(product.id);
  const quantity = cart.find(item => item.id === product.id)?.quantity || 0;

  return (
    <article className="product-card">
      <div className="product-image">
        <Link to={`/products/${product.id}`}>
          <img src={product.image} alt={product.name} />
        </Link>

        <button
          className={`heart${saved ? " is-saved" : ""}`}
          onClick={() => toggleWishlist(product)}
          aria-label={saved ? "Remove from wishlist" : "Add to wishlist"}
          aria-pressed={saved}
        >
          <AnimatedHeart filled={saved} />
        </button>
      </div>

      <div className="product-info">
        <p>{product.category} · {product.tag}</p>

        <Link to={`/products/${product.id}`}>
          <h3>{product.name}</h3>
        </Link>

        <span className="rating">★ {product.rating}</span>

        <div className="price-row">
          <span className="price">
            ₹{product.price.toLocaleString("en-IN")}
          </span>

          {quantity > 0 ? <QuantityControls item={product} quantity={quantity} /> : <button
            className="icon-btn card-cart"
            onClick={() => addToCart(product)}
            aria-label={`Add ${product.name} to cart`}
          >
            <ShoppingCart size={17} />
          </button>}
        </div>
      </div>
    </article>
  );
}
