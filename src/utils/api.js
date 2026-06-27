const API_BASE = '/api';

/**
 * Returns the stored JWT from localStorage, or null.
 */
export const getToken = () => localStorage.getItem('dishoom_token');

/**
 * Saves a JWT to localStorage.
 */
export const setToken = (token) => localStorage.setItem('dishoom_token', token);

/**
 * Removes the JWT from localStorage.
 */
export const removeToken = () => localStorage.removeItem('dishoom_token');

/**
 * Makes an authenticated fetch request.
 * Automatically attaches Bearer token if present.
 *
 * @param {string} endpoint  - e.g. '/auth/login'
 * @param {object} options   - standard fetch options
 * @returns {Promise<any>}   - parsed JSON response
 */
const apiFetch = async (endpoint, options = {}) => {
  const token = getToken();

  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(options.headers || {}),
  };

  const response = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers,
  });

  const data = await response.json();

  if (!response.ok) {
    // Throw an error with the server's message
    throw new Error(data.message || 'Request failed');
  }

  return data;
};

// ─── Auth API helpers ─────────────────────────────────────────────────────────

export const apiSignup = (payload) =>
  apiFetch('/auth/signup', { method: 'POST', body: JSON.stringify(payload) });

export const apiLogin = (payload) =>
  apiFetch('/auth/login', { method: 'POST', body: JSON.stringify(payload) });

export const apiMe = () => apiFetch('/auth/me');

export const apiLogout = () =>
  apiFetch('/auth/logout', { method: 'POST' });

export const apiSendOtp = (payload) =>
  apiFetch('/auth/send-otp', { method: 'POST', body: JSON.stringify(payload) });

export const apiVerifyOtp = (payload) =>
  apiFetch('/auth/verify-otp', { method: 'POST', body: JSON.stringify(payload) });

export default apiFetch;
