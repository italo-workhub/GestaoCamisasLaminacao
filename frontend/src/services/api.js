import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:8080", // URL da tua API Spring Boot
});

export default api;
