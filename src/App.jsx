
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import Navbar from "./components/Navbar";
import AIShoppingAssistant from "./components/ShoppingAssistant";

import Home from "./pages/Homepage";
import Products from "./pages/Products";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";

import { ProductProvider } from "./context/ProductContext";
import { CartProvider } from "./context/CartContext";
import { WishlistProvider } from "./context/WishlistContext";
import { ThemeProvider, useTheme } from "./context/ThemeContext";

function AppLayout() {
  const { darkMode } = useTheme();

  return (
    <div className={`app ${darkMode ? "dark" : ""}`}>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/products/:id" element={<ProductDetails />} />
        <Route path="/cart" element={<Cart />} />

        <Route
          path="*"
          element={
            <main className="container empty">
              <h2>Page not found</h2>
              <Link to="/" className="primary-btn">
                Go home
              </Link>
            </main>
          }
        />
      </Routes>

      <footer className="footer">
        <p>
          {new Date().getFullYear()} ShopSmart AI.
          Demonstrative E-Commerce Frontend
        </p>

        <p style={{ marginTop: 7 }}>
          Products and prices are illustrative.
          Checkout is not connected to a payment provider.
        </p>
      </footer>

      <AIShoppingAssistant />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <ProductProvider>
          <CartProvider>
            <WishlistProvider>
              <AppLayout />
            </WishlistProvider>
          </CartProvider>
        </ProductProvider>
      </ThemeProvider>
    </BrowserRouter>
  );
}
