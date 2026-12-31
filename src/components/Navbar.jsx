
import { Link, NavLink } from "react-router-dom";
import { ShoppingBag, Sun, Moon } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useTheme } from "../context/ThemeContext";

export default function Navbar() {
  const { cartCount } = useCart();
  const { darkMode, toggleTheme } = useTheme();

  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        ShopSmart<span> AI.</span>
      </Link>

      <div className="nav-links">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/products">Shop</NavLink>
        <NavLink to="/cart" className="cart-link">
          Cart {cartCount > 0 && <span className="nav-count">{cartCount}</span>}
        </NavLink>
      </div>

      <div className="nav-actions">
        <button
          className="icon-btn"
          onClick={toggleTheme}
          aria-label={darkMode ? "Switch to light theme" : "Switch to dark theme"}
          title={darkMode ? "Switch to light theme" : "Switch to dark theme"}
        >
          {darkMode ? <Sun size={18} /> : <Moon size={18} />}
        </button>

        <NavLink to="/cart" className={({ isActive }) => `icon-btn nav-cart${isActive ? " active" : ""}`} aria-label={`Shopping cart, ${cartCount} items`}>
          <ShoppingBag size={18} />
        </NavLink>
      </div>
    </nav>
  );
}
