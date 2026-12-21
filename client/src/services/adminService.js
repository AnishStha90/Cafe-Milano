import api from './api.js';

export const getStats = () => api.get('/admin/stats').then((r) => r.data);

// Enquiries & subscriptions: resource = contact-enquiries | business-enquiries | newsletter-subscribers | launch-notifications
export const listResource = (resource, params) => api.get(`/admin/${resource}`, { params }).then((r) => r.data);
export const updateResource = (resource, id, data) => api.patch(`/admin/${resource}/${id}`, data).then((r) => r.data.item);
export const deleteResource = (resource, id) => api.delete(`/admin/${resource}/${id}`).then((r) => r.data);
export const exportResourceUrl = (resource) => `${api.defaults.baseURL}/admin/${resource}/export`;

// Content management
export const listProducts = () => api.get('/admin/products').then((r) => r.data.items);
export const createProduct = (data) => api.post('/admin/products', data).then((r) => r.data.item);
export const updateProduct = (id, data) => api.patch(`/admin/products/${id}`, data).then((r) => r.data.item);
export const deleteProduct = (id) => api.delete(`/admin/products/${id}`).then((r) => r.data);

export const listGallery = () => api.get('/admin/gallery').then((r) => r.data);
export const createGalleryItem = (data) => api.post('/admin/gallery', data).then((r) => r.data.item);
export const updateGalleryItem = (id, data) => api.patch(`/admin/gallery/${id}`, data).then((r) => r.data.item);
export const deleteGalleryItem = (id) => api.delete(`/admin/gallery/${id}`).then((r) => r.data);

export const uploadImage = (file) => {
  const form = new FormData();
  form.append('image', file);
  return api.post('/admin/uploads', form).then((r) => r.data.url);
};

// Website content (page text, contact details, menu, photos)
export const getContent = () => api.get('/admin/content').then((r) => r.data);
export const saveContent = (key, data) => api.patch(`/admin/content/${key}`, { data }).then((r) => r.data);
export const resetContent = (key) => api.delete(`/admin/content/${key}`).then((r) => r.data);
