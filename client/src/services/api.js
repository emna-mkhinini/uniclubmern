import axios from 'axios';

import { store } from '../redux/store';

import { logout } from '../redux/authSlice';

const api = axios.create({

    baseURL: import.meta.env.VITE_API_URL
        || 'http://localhost:3000/api',

    headers: {
        'Content-Type': 'application/json'
    }
});

// Intercepteur de requêtes

api.interceptors.request.use((config) => {

    const token = store.getState().auth.token;

    if (token) {

        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
});

// Intercepteur de réponses

api.interceptors.response.use(

    (response) => response,

    (error) => {

        if (
            error.response?.status === 401 &&
            error.config?.headers?.Authorization &&
            store.getState().auth.token
        ) {
            store.dispatch(logout());
        }

        return Promise.reject(error);
    }
);

export default api;