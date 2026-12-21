import api from './api.js';

export const login = (credentials) => api.post('/auth/login', credentials).then((r) => r.data.admin);
export const logout = () => api.post('/auth/logout').then((r) => r.data);
export const getSession = () => api.get('/auth/me').then((r) => r.data.admin);
export const changePassword = (data) => api.patch('/auth/password', data).then((r) => r.data);
export const getCaptcha = () => api.get('/auth/captcha').then((r) => r.data);
