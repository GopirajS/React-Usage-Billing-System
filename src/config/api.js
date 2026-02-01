// API Configuration
// This file centralizes the base URL for all API calls in the project

// For production, use the Vercel deployed backend
// For development, you can use relative paths (proxy) or localhost
const getBaseUrl = () => {
  // Check if we're in production (Vite's import.meta.env.PROD)
  if (import.meta.env.PROD) {
    return 'https://nodejs-express-geocoding.vercel.app';
  }
  
  // For development, use relative path (relies on Vite proxy)
  // Or uncomment the line below to use localhost directly
  // return 'http://localhost:5000';
  return '';
};

// Export the base URL
export const API_BASE_URL = getBaseUrl();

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

// Common fetch options
export const fetchOptions = {
  headers: {
    'Content-Type': 'application/json',
  },
  credentials: 'include',
};

// Helper function for GET requests
export const apiGet = async (endpoint) => {
  const url = createApiUrl(endpoint);
  const response = await fetch(url, {
    ...fetchOptions,
    method: 'GET',
  });
  return response.json();
};

// Helper function for POST requests
export const apiPost = async (endpoint, data) => {
  const url = createApiUrl(endpoint);
  const response = await fetch(url, {
    ...fetchOptions,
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
    method: 'DELETE',
  });
  return response.json();
};
