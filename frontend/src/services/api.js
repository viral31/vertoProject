const API_BASE = '/api';

export const api = {
  async getProducts() {
    const response = await fetch(`${API_BASE}/products`);
    return response.json();
  },

  async checkout(items) {
    const response = await fetch(`${API_BASE}/checkout`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ items })
    });
    return response.json();
  }
};