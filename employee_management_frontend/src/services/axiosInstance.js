import axios from "axios";

const axiosInstance = axios.create({
    baseURL: "http://localhost:3939",
    headers: {
        "Content-Type": "application/json"
    },
    auth: {
        username: "test2",
        password: "test123"
    }
});

export default axiosInstance;