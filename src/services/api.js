import axios from "axios";
import { clearStoredSession, isAcceptableToken, parseStoredJson } from "../utils/session";

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000/api'
});

function readToken() {
    const authData = parseStoredJson(localStorage.getItem('authorization'));
    const token = authData?.token;
    return isAcceptableToken(token) ? token : null;
}

function rejectSession() {
    clearStoredSession();
    if (window.location.pathname !== '/login') {
        window.location.href = '/login';
    }
    return Promise.reject(new Error("Sessão inválida."));
}

api.interceptors.request.use(
    config => {
        if (config.url === '/auth/login') {
            return config;
        }

        const token = readToken();
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
            return config;
        }

        if (config.url === '/auth/register') {
            return config;
        }

        return rejectSession();
    },
    error => Promise.reject(error)
);

api.interceptors.response.use(
    response => response,
    error => {
        if (error.response && error.response.status === 401 && window.location.pathname !== '/login') {
            clearStoredSession();
            window.location.href = '/login';
        }
        return Promise.reject(error);
    }
);

export default api;
