import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  timeout: Number(import.meta.env.VITE_API_TIMEOUT) || 30000,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use(
  (config) => {

    if (import.meta.env.VITE_ENABLE_LOGS === "true") {
      console.log("REQUEST =>", config);
    }

    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => {

    if (import.meta.env.VITE_ENABLE_LOGS === "true") {
      console.log("RESPONSE =>", response);
    }

    return response;
  },
  (error) => {

    console.error("API ERROR =>", error);

    if (error.response?.status === 401) {
      console.error("No autorizado");
    }

    return Promise.reject(error);
  }
);

export default api;