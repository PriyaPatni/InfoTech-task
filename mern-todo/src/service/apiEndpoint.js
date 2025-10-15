import api from "./appApi";

export const loginAPI = (username, password, expiresInMins = 60) =>
  api.post("/auth/login", { username, password, expiresInMins });

export const refreshAPI = (refreshToken, expiresInMins = 60) =>
  api.post("/auth/refresh", { refreshToken, expiresInMins });

export const getTodos = (limit = 50, skip = 0) =>
  api.get(`/todos?limit=${limit}&skip=${skip}`);

export const getTodo = (id) => api.get(`/todos/${id}`);
export const addTodo = (todo) => api.post("/todos/add", todo);
export const updateTodo = (id, payload) => api.put(`/todos/${id}`, payload);
export const deleteTodo = (id) => api.delete(`/todos/${id}`);