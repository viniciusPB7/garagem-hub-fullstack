import axios from "axios";

const TOKEN_KEY = "garagem_hub_token";
const USER_KEY = "garagem_hub_user";

function resolveRootUrl() {
  if (import.meta.env.VITE_API_URL) {
    return import.meta.env.VITE_API_URL.replace(/\/api\/?$/, "").replace(/\/+$/, "");
  }
  const host = window.location.hostname;
  if (host.endsWith(".app.github.dev")) {
    const backendHost = host.replace("-5173.", "-8080.");
    return `https://${backendHost}`;
  }
  return "http://localhost:8080";
}

const ROOT_URL = resolveRootUrl();

export function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function setAuthSession(authData) {
  if (authData?.token) {
    localStorage.setItem(TOKEN_KEY, authData.token);
  }
  if (authData) {
    localStorage.setItem(
      USER_KEY,
      JSON.stringify({
        nome: authData.nome || "",
        email: authData.email || "",
        role: authData.role || "ROLE_USER",
      })
    );
  }
}

export function clearAuthSession() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
}

export function getStoredUser() {
  try {
    const raw = localStorage.getItem(USER_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

const api = axios.create({
  baseURL: `${ROOT_URL}/api`,
  headers: {
    "Content-Type": "application/json",
  },
});

const authApi = axios.create({
  baseURL: `${ROOT_URL}/auth`,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use((config) => {
  const token = getToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      clearAuthSession();
      if (window.location.pathname !== "/login") {
        window.location.href = "/login";
      }
    }
    return Promise.reject(error);
  }
);

export function loginUsuario(payload) {
  return authApi.post("/login", payload);
}

export function registrarUsuario(payload) {
  return authApi.post("/register", payload);
}

export function getGaragens() {
  return api.get("/garagens");
}

export function criarGaragem(payload) {
  return api.post("/garagens", payload);
}

export function getVeiculos() {
  return api.get("/veiculos");
}

export function getVeiculoById(id) {
  return api.get(`/veiculos/${id}`);
}

export function criarVeiculo(payload) {
  return api.post("/veiculos", payload);
}

export function atualizarVeiculo(id, payload) {
  return api.put(`/veiculos/${id}`, payload);
}

export function deletarVeiculo(id) {
  return api.delete(`/veiculos/${id}`);
}

export default api;
