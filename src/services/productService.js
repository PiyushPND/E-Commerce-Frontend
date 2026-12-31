
import products from "../products";

export function getAllProducts() {
  return products;
}

export function getProductById(id) {
  return products.find(product => product.id === id);
}

export function getRelatedProducts(product) {
  return products.filter(
    item =>
      item.category === product.category &&
      item.id !== product.id
  );
}
