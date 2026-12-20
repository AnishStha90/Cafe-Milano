import axios from 'axios';

/**
 * Shared Axios instance.
 * - `withCredentials` sends the httpOnly admin session cookie; no tokens are kept in JS or localStorage.
 * - Errors are normalised to `{ message, fieldErrors, status }` so forms can display them uniformly.
 */
export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  withCredentials: true,
  timeout: 15000,
  headers: { 'X-Requested-With': 'XMLHttpRequest' },
});

export function normaliseError(error) {
  if (axios.isCancel(error)) return { cancelled: true, message: 'Request cancelled' };
  const status = error.response?.status;
  const data = error.response?.data;
  const fieldErrors = {};
  if (Array.isArray(data?.errors)) {
    for (const e of data.errors) if (e.field && !fieldErrors[e.field]) fieldErrors[e.field] = e.message;
  }
  let message = data?.message;
  if (!message) {
    if (!error.response) message = 'We could not reach the server. Please check your connection and try again.';
    else if (status === 429) message = 'Too many attempts. Please wait a moment and try again.';
    else message = 'Something went wrong. Please try again.';
  }
  return { status, message, fieldErrors };
}

api.interceptors.response.use(
  (response) => response,
  (error) => Promise.reject(Object.assign(error, { normalised: normaliseError(error) }))
);

export default api;
