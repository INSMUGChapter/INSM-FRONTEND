// Backend server address. Set VITE_SERVER_URL in .env.local to override
// (e.g. VITE_SERVER_URL=http://192.168.1.192:5000 for testing on your network).
export const SERVER_URL = (import.meta.env.VITE_SERVER_URL || "http://localhost:5000").replace(/\/$/, "");
export const API_URL = import.meta.env.VITE_API_URL || `${SERVER_URL}/api`;
