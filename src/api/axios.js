import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "https://form-backend-8qmg.onrender.com/api",
});

export default API;
