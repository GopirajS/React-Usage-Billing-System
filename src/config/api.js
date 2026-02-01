// API Configuration
// This file centralizes the base URL for all API calls in the project
// Use environment variable VITE_API_BASE_URL or fallback to default

// Base URL for the backend API - from environment variable or default
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "https://nodejs-express-geocoding.vercel.app";

// Helper function to get JWT token from localStorage
const getToken = () => {
  try {
    const user = localStorage.getItem('user');
    if (user) {
      const userData = JSON.parse(user);
      return userData.token || null;
    }
  } catch (e) {
    console.error('Error getting token:', e);
  }
  return null;
};

// Helper function to create full API URLs
export const createApiUrl = (endpoint) => {
  const baseUrl = API_BASE_URL;
  
  // If baseUrl is empty, use relative path (works with Vite proxy)
  if (!baseUrl) {
    return endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
  }
  
  // Remove trailing slash from baseUrl if present
  const cleanBaseUrl = baseUrl.replace(/\/$/, '');
  // Ensure endpoint starts with /
  const cleanEndpoint = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
  
  return `${cleanBaseUrl}${cleanEndpoint}`;
};

// Get auth headers with JWT token
export const getAuthHeaders = () => {
  const headers = {
    'Content-Type': 'application/json',
  };
  
  const token = getToken();
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  
  return headers;
};

// Common fetch options with auth
export const fetchOptions = {
  headers: getAuthHeaders(),
  credentials: 'include',
};

// Helper function for GET requests
export const apiGet = async (endpoint) => {
  const url = createApiUrl(endpoint);
  const response = await fetch(url, {
    ...fetchOptions,
    headers: getAuthHeaders(),
    method: 'GET',
  });
  return response.json();
};

// Helper function for POST requests
export const apiPost = async (endpoint, data) => {
  const url = createApiUrl(endpoint);
  const response = await fetch(url, {
    ...fetchOptions,
    headers: getAuthHeaders(),
    method: 'POST',
    body: JSON.stringify(data),
  });
  return response.json();
};

// Helper function for PUT requests
export const apiPut = async (endpoint, data) => {
  const url = createApiUrl(endpoint);
  const response = await fetch(url, {
    ...fetchOptions,
    headers: getAuthHeaders(),
    method: 'PUT',
    body: JSON.stringify(data),
  });
  return response.json();
};

// Helper function for DELETE requests
export const apiDelete = async (endpoint) => {
  const url = createApiUrl(endpoint);
  const response = await fetch(url, {
    ...fetchOptions,
    headers: getAuthHeaders(),
    method: 'DELETE',
  });
  return response.json();
};
