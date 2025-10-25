import axios from 'axios';

const API = axios.create({
    baseURL: 'http://localhost:3000',
});

// Add request interceptor to include auth token
API.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export const signup = (data) => API.post('/signup', data);
export const signin = (data) => API.post('/signin', data);
export const ngoSignup = (data) => API.post('/ngo/signup', data);
export const ngoSignin = (data) => API.post('/ngo/signin', data);
export const getNgosByCity = (city) => API.get(`/ngo/${city}`);