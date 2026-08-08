import axios from "axios";

const adminAPI = axios.create({
  baseURL: "https://himshakti-project-1.onrender.com/api",
});

// Add JWT automatically
adminAPI.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export default adminAPI;