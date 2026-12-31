
import SearchBar from "../components/SearchBar";
import ProductGrid from "../components/ProductGrid";
import { useProducts } from "../context/ProductContext";

export default function Products() {
  const { filteredProducts } = useProducts();

  return (
    <main className="container">
      <h1 className="page-title">Explore products</h1>

      <p className="muted">
        Find something that fits your everyday life.
      </p>

      <SearchBar />

      <p className="muted" style={{ marginBottom: 18 }}>
        Showing {filteredProducts.length} products
      </p>

      <ProductGrid products={filteredProducts} />
    </main>
  );
}
