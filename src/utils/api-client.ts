import axios from "axios";

// Create instance with standard settings
const apiClient = axios.create({
    baseURL: "/api/v1", // Using Next.js rewrites to proxy to backend
    withCredentials: true, // Crucial for cookie-based auth
    headers: {
        "Content-Type": "application/json",
    },
});

export default apiClient;
