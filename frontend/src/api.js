import axios from "axios";
import { cerrarSesion } from "./auth";

const api = axios.create({ baseURL: "http://localhost:8080" });

// Adjunta el token JWT (guardado en LocalStorage) a cada petición
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Token vencido o inválido: cerrar sesión
api.interceptors.response.use(
  (r) => r,
  (error) => {
    if (error.response?.status === 401 && localStorage.getItem("token")) {
      cerrarSesion();
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

export default api;
