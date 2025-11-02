const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:3000";

export const api = {
  login: `${API_BASE_URL}/api/auth/login`,
  register: `${API_BASE_URL}/api/auth/register`,
  streams: `${API_BASE_URL}/api/streams`,
  streamKey: `${API_BASE_URL}/api/streams/key`,
  updateDisplayName: `${API_BASE_URL}/api/users/update-display-name`,
};
