const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8001';

export async function apiRequest(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    method: options.method || 'GET',
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    credentials: 'include',
    body: options.body ? JSON.stringify(options.body) : undefined,
  });

  let data = null;
  const text = await response.text();

  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    data = text;
  }

  if (!response.ok) {
    const message = data?.message || data?.sqlMessage || 'Request failed';
    throw new Error(message);
  }

  return data;
}

export const api = {
  login: (payload) => apiRequest('/auth/login', { method: 'POST', body: payload }),
  register: (payload) => apiRequest('/auth/register', { method: 'POST', body: payload }),

  getSpareParts: () => apiRequest('/spare-parts'),
  createSparePart: (payload) => apiRequest('/spare-parts', { method: 'POST', body: payload }),

  getStockIn: () => apiRequest('/stockin'),
  createStockIn: (payload) => apiRequest('/stockin', { method: 'POST', body: payload }),

  getStockOut: () => apiRequest('/stockout'),
  createStockOut: (payload) => apiRequest('/stockout', { method: 'POST', body: payload }),
  updateStockOut: (id, payload) => apiRequest(`/stockout/${id}`, { method: 'PUT', body: payload }),
  deleteStockOut: (id) => apiRequest(`/stockout/${id}`, { method: 'DELETE' }),

  getDailyStockOut: () => apiRequest('/reports/daily-stockout'),
  getStockStatus: () => apiRequest('/reports/stock-status'),
};
