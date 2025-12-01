// src/services/api.js
const API_URL = '/api/products';  // usa proxy

export async function getProducts() {
  const res = await fetch(API_URL);
  return res.json();
}

// ... las otras funciones igual, usando `${API_URL}/${id}` para get/update/delete


export async function createProduct(product) {
  await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(product)
  });
}

export async function updateProduct(id, product) {
  await fetch(`${API_URL}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(product)
  });
}

export async function deleteProduct(id) {
  await fetch(`${API_URL}/${id}`, {
    method: 'DELETE'
  });
}
