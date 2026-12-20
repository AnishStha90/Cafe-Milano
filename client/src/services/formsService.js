import api from './api.js';

// Reusable public form submissions. Each resolves to the API's `{ success, message }` body.
export const submitContact = (data) => api.post('/contact', data).then((r) => r.data);
export const submitBusinessEnquiry = (data) => api.post('/business-enquiries', data).then((r) => r.data);
export const subscribeNewsletter = (data) => api.post('/newsletter', data).then((r) => r.data);
export const subscribeLaunch = (data) => api.post('/launch-notifications', data).then((r) => r.data);
