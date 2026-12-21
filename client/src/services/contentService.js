import api from './api.js';

// The API must answer with the expected shape. Anything else (an HTML page from a misconfigured
// proxy, an older server, a partial record) is treated as a failed request so callers use defaults.
const expectArray = (value) => {
  if (!Array.isArray(value)) throw new Error('Unexpected API response');
  return value;
};
const expectObject = (value) => {
  if (!value || typeof value !== 'object' || Array.isArray(value)) throw new Error('Unexpected API response');
  return value;
};

export const getProducts = (params, config) => api.get('/products', { params, ...config }).then((r) => expectArray(r.data?.items));
export const getProduct = (slug, config) => api.get(`/products/${encodeURIComponent(slug)}`, config).then((r) => expectObject(r.data?.item));
export const getGallery = (params, config) => api.get('/gallery', { params, ...config }).then((r) => expectArray(r.data?.items));
export const getSiteContent = (config) => api.get('/content', config).then((r) => expectObject(r.data?.content));
