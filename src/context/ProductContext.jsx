
import { createContext, useContext, useMemo, useState } from "react";
import products from "../products";

const ProductContext = createContext(null);

export function ProductProvider({ children }) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const categories = [
    "All",
    ...new Set(products.map(product => product.category))
  ];

  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      const query = search.toLowerCase();

      const matchesSearch =
        product.name.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query);

      const matchesCategory =
        category === "All" || product.category === category;

      return matchesSearch && matchesCategory;
    });
  }, [search, category]);

  return (
    <ProductContext.Provider
      value={{
        products,
        search,
        setSearch,
        category,
        setCategory,
        categories,
        filteredProducts
      }}
    >
      {children}
    </ProductContext.Provider>
  );
}

export function useProducts() {
  return useContext(ProductContext);
}
