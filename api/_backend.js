// Reads public data from the INSM backend for the functions in this folder
const SERVER = (process.env.VITE_SERVER_URL || "https://api.insmug.org").replace(/\/$/, "");
export const API_URL = `${process.env.VITE_API_URL || `${SERVER}/api`}/v1`;

export const getJson = async (path) => {
  try {
    const response = await fetch(`${API_URL}${path}`, { signal: AbortSignal.timeout(5000) });
    return response.ok ? await response.json() : null;
  } catch {
    return null;
  }
};
