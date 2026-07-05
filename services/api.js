import axios from 'axios';


const api = axios.create({
    baseURL: "http://localhost:3001/api",
    timeout: 1000
});

api.interceptors.request.use((config) => {
    // Busca o token do armazenamento local
    const token = localStorage.getItem('@Clinica:token');
    // Se existir token, injeta no cabeçalho
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
}, (erro) => {
    return Promise.reject(erro);
});

export default api;