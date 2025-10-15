import axios from "axios";

const baseURL = process.env.NEXT_PUBLIC_DUMMY_BASE;

const LOCAL_KEY = "demo_auth";

const token = localStorage.getItem(LOCAL_KEY) || '';

export const api = axios.create({
  baseURL: baseURL,
  headers: { "Content-Type": "application/json" },
});

api.interceptors.request.use(async function (config) {
    config.headers.Authorization = `Bearer ${token}`;
    return config
})

export default api;

export const setAuthToken = (token) => {
  if (token) api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  else delete api.defaults.headers.common["Authorization"];
};
