import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5001",
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

export const authAPI = {
  getCurrentUser: () => api.get("/auth/user"),

  logout: () => api.get("/auth/logout"),
};

export const searchAPI = {
  getTopSearches: () => api.get("/api/top-searches"),

  searchImages: (term) => api.post("/api/search", { term }),

  getHistory: () => api.get("/api/history"),
};

export default api;
