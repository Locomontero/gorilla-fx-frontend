import axios from "axios";

// -------- AUTH (login / register) --------
export const authApi = axios.create({
    baseURL: "http://localhost:8080/auth",
    timeout: 5000,
});

// -------- API PROTEGIDA --------
export const api = axios.create({
    baseURL: "http://localhost:8080/api",
    timeout: 5000,
});

api.interceptors.request.use(config => {
    const token = localStorage.getItem("token");
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});
