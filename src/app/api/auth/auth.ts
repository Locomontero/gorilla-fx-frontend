import { authApi } from "../../Axios";

export const login = (username: string, password: string) =>
    authApi.post("/login", { username, password });

export const me = () =>
    authApi.get("/auth/me");

