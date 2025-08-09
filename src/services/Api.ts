import axios from "axios";
import { API_URL } from "../utils/config";
import {getToken, getRefreshToken, setToken, removeToken} from "../utils/token";
import type { RefreshResponse } from "../services/login_auth"
// Crea una instancia de axios
const api = axios.create({
  baseURL: API_URL,
});

// Agrega el token de acceso a cada petición automáticamente
api.interceptors.request.use((config) => {
  const token = getToken();
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Si recibimos un 401, intentamos refrescar el token
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (
      error.response?.status === 401 &&
      !originalRequest._retry &&
      getRefreshToken()
    ) {
      originalRequest._retry = true;

      try {
        const refreshResponse = await axios.post<RefreshResponse>(`${API_URL}/token/refresh/`, {
            refresh: getRefreshToken(),
        });

        const newAccess = refreshResponse.data.access;
        setToken(newAccess);

        // Volvemos a agregar el nuevo token al header
        originalRequest.headers.Authorization = `Bearer ${newAccess}`;

        return api(originalRequest); // Reintenta la petición original
      } catch (refreshError) {
        console.error("Error al refrescar token", refreshError);
        removeToken(); // Limpia todo si no se pudo refrescar
        window.location.href = "/login"; // Redirige a login
      }
    }

    return Promise.reject(error);
  }
);

export default api;

// Ejemplo de función para pedir datos del usuario
export const getUserData = async () => {
  const response = await api.get("/api/incomes/");
  return response.data;
};


// import axios from "axios";
// import { API_URL } from "../utils/config";

// export const Api = axios.create({
//   baseURL: API_URL,
//   headers: {
//     "Content-Type": "application/json",
//     Accept: "application/json",
//   },
// });

// Api.interceptors.request.use((config) => {
//   const token = localStorage.getItem("token");
//   if (token && config.headers) {
//     config.headers.Authorization = `Bearer ${token}`;
//   }
//   return config;
// });