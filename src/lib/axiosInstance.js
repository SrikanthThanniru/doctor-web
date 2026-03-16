import axios from "axios";

const BASE_URL = "http://localhost:8080/api";

// Public axios instance — no auth headers added (public website)
const axiosInstance = axios.create({
  baseURL: BASE_URL,
  withCredentials: false,
});

export default axiosInstance;

