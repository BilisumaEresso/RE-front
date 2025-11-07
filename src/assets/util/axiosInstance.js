// src/utils/axiosInstance.js
import axios from "axios";

// Create axios instance with base configuration
const axiosInstance = axios.create({
  baseURL: "http://localhost:8000/api/v1/",
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Request interceptor to add auth token
axiosInstance.interceptors.request.use(
  (config) => {
    // Get token from localStorage (following your blogData pattern)
    const blogData = localStorage.getItem("blogData");
    if (blogData) {
      try {
        const { token } = JSON.parse(blogData);
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
      } catch (error) {
        console.error("Error parsing blogData:", error);
      }
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle common errors
// axiosInstance.interceptors.response.use(
//   (response) => {
//     return response;
//   },
//   (error) => {
//     // Handle common HTTP errors
//     if (error.response) {
//       switch (error.response.code) {
//         case 401:
//           // Unauthorized - clear storage and redirect to login
//           localStorage.removeItem("blogData");
//           window.location.href = "/login";
//           break;
//         case 403:
//           console.error("Forbidden: You do not have permission");
//           break;
//         case 404:
//           console.error("Not Found: The requested resource was not found");
//           break;
//         case 500:
//           console.error("Server Error: Please try again later");
//           break;
//         default:
//           console.error("An error occurred:", error.response.data);
//       }
//     } else if (error.request) {
//       console.error("Network Error: Please check your connection");
//     } else {
//       console.error("Error:", error.message);
//     }
//     return Promise.reject(error);
//   }
// );

export default axiosInstance;
