const API_URL = import.meta.env.VITE_API_URL || "http://127.0.0.1:5001";
const TOKEN_KEY = "taskflow_token";

export function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function setToken(token) {
  localStorage.setItem(TOKEN_KEY, token);
}

export function clearToken() {
  localStorage.removeItem(TOKEN_KEY);
}

export async function apiRequest(
  path,
  { method = "GET", body, token, signal } = {}
) {
  const headers = { "Content-Type": "application/json" };
  const authToken = token ?? getToken();

  if (authToken) {
    headers.Authorization = `Bearer ${authToken}`;
  }

  const response = await fetch(`${API_URL}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
    signal,
  });

  let data = null;
  const text = await response.text();
  if (text) {
    try {
      data = JSON.parse(text);
    } catch {
      data = { message: text };
    }
  }

  if (!response.ok) {
    const error = new Error(data?.message || "Request failed");
    error.status = response.status;
    error.data = data;
    throw error;
  }

  return data;
}

export const authApi = {
  register: (payload) =>
    apiRequest("/api/auth/register", { method: "POST", body: payload }),
  login: (payload) =>
    apiRequest("/api/auth/login", { method: "POST", body: payload }),
  me: () => apiRequest("/api/auth/me"),
};

export const tasksApi = {
  list: ({ signal } = {}) => apiRequest("/api/tasks", { signal }),
  create: (payload) =>
    apiRequest("/api/tasks", { method: "POST", body: payload }),
  update: (id, payload) =>
    apiRequest(`/api/tasks/${id}`, { method: "PUT", body: payload }),
  remove: (id) => apiRequest(`/api/tasks/${id}`, { method: "DELETE" }),
};
