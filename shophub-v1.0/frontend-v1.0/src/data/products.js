const API_URL = "http://127.0.0.1:8000/api/products/";

export async function getProducts() {
  const res = await fetch(API_URL);

  if (!res.ok) {
    throw new Error("Failed to fetch products");
  }

  return await res.json();
}

export async function getProductById(id) {
  const res = await fetch(`${API_URL}${id}/`);

  if (!res.ok) {
    throw new Error("Product not found");
  }

  return await res.json();
}
