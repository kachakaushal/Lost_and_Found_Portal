import axios from "axios";

const API = axios.create({
  baseURL: "/api",
});

// Add token to requests
API.interceptors.request.use((config) => {
  const user = JSON.parse(localStorage.getItem("user"));
  if (user?.token) {
    config.headers.Authorization = `Bearer ${user.token}`;
  }
  return config;
});

// Auth
export const loginUser = (data) => API.post("/auth/login", data);
export const registerUser = (data) => API.post("/auth/register", data);
export const getProfile = () => API.get("/auth/profile");
export const updateProfile = (data) => API.put("/auth/profile", data);

// Items
export const getItems = (params) => API.get("/items", { params });
export const getItem = (id) => API.get(`/items/${id}`);
export const createItem = (data) => API.post("/items", data);
export const updateItem = (id, data) => API.put(`/items/${id}`, data);
export const deleteItem = (id) => API.delete(`/items/${id}`);
export const getUserItems = () => API.get("/items/my-items");
export const getStats = () => API.get("/items/stats");

// Claims
export const createClaim = (data) => API.post("/claims", data);
export const getItemClaims = (itemId) => API.get(`/claims/item/${itemId}`);
export const updateClaimStatus = (id, data) => API.put(`/claims/${id}`, data);
export const getUserClaims = () => API.get("/claims/my-claims");

export default API;
