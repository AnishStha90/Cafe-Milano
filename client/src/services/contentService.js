import api from './api.js';

export const getProducts = (params, config) => api.get('/products', { params, ...config }).then((r) => r.data.items);
export const getProduct = (slug, config) => api.get(`/products/${encodeURIComponent(slug)}`, config).then((r) => r.data.item);
export const getGallery = (params, config) => api.get('/gallery', { params, ...config }).then((r) => r.data.items);
export const getSiteContent = (config) => api.get('/content', config).then((r) => r.data.content);
