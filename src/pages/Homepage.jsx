
import { Link } from "react-router-dom";
import ProductGrid from "../components/ProductGrid";
import { useProducts } from "../context/ProductContext";

export default function Home() {
  const { products } = useProducts();

  return (
    <main className="container">
      <section className="hero">
        <div className="hero-content">
          <span className="eyebrow">
            SMARTER SHOPPING STARTS HERE
          </span>

          <h1>Find things you'll love.</h1>

          <p>
            Discover everyday essentials, explore new favourites
            and get personalised shopping help with AI.
          </p>

          <Link to="/products" className="primary-btn">
            Explore collection
          </Link>
        </div>

        <img
          src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=700"
          alt="Lifestyle collection"
        />
      </section>

      <div className="section-head">
        <h2>Featured products</h2>
        <Link to="/products" className="muted">View all →</Link>
      </div>

      <ProductGrid products={products.slice(0, 4)} />

      <div className="section-head">
        <h2>Discover more</h2>
        <Link to="/products" className="muted">Explore collection →</Link>
      </div>

      <ProductGrid products={products.slice(4, 8)} />
    </main>
  );
}
