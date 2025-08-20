import axios from "axios";
console.log("Base URL:", import.meta.env.VITE_BASE_URL); // Should log the URL
const api = axios.create({
  baseURL: import.meta.env.VITE_BASE_URL, //
  withCredentials : true,
});

export default api;
