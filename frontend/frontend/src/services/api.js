import axios from "axios";

function resolveBaseUrl() {
  if (import.meta.env.VITE_API_URL) {
    return import.meta.env.VITE_API_URL.replace(/\/+$/, "");
  }
  const host = window.location.hostname;
  // No GitHub Codespaces, portas ficam no formato: <nome>-5173.app.github.dev
  if (host.endsWith(".app.github.dev")) {
    const backendHost = host.replace("-5173.", "-8080.");
    return `https://${backendHost}/api`;
  }
  return "http://localhost:8080/api";
}

const api = axios.create({
  baseURL: resolveBaseUrl(),
  headers: {
    "Content-Type": "application/json",
  },
});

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
