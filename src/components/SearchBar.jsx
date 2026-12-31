
import { Search } from "lucide-react";
import { useProducts } from "../context/ProductContext";

export default function SearchBar() {
  const {
    search,
    setSearch,
    category,
    setCategory,
    categories
  } = useProducts();

  return (
    <>
      <div className="search-wrap">
        <input
          className="search-input"
          type="search"
          aria-label="Search products"
          placeholder="Search products..."
          value={search}
          onChange={event => setSearch(event.target.value)}
        />
        <Search className="search-icon" size={20} aria-hidden="true" />
      </div>

      <div className="filters">
        {categories.map(item => (
          <button
            key={item}
            className={`filter ${category === item ? "active" : ""}`}
            onClick={() => setCategory(item)}
          >
            {item}
          </button>
        ))}
      </div>
    </>
  );
}
