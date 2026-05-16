import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
export const API_BASE = `${BACKEND_URL}/api`;

export const api = axios.create({
  baseURL: API_BASE,
  timeout: 15000,
});

export async function fetchProducts(params = {}) {
  // Clean undefined / empty / 'all' values
  const cleaned = Object.fromEntries(
    Object.entries(params).filter(
      ([, v]) => v !== undefined && v !== null && v !== '' && v !== 'all'
    )
  );
  const { data } = await api.get('/products', { params: cleaned });
  return data;
}

export async function fetchProductBySlug(slug) {
  const { data } = await api.get(`/products/${slug}`);
  return data;
}

export async function fetchRelatedProducts(slug, limit = 4) {
  const { data } = await api.get(`/products/${slug}/related`, { params: { limit } });
  return data;
}

export async function fetchFilterOptions() {
  const { data } = await api.get('/products/filters');
  return data;
}

export async function fetchComparison() {
  const { data } = await api.get('/comparison');
  return data;
}

export function formatUSD(n) {
  if (typeof n !== 'number') return '—';
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(n);
}
