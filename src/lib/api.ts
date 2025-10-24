import axios from "axios";
import { z } from "zod";

// Configure your backend API URL here
export const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

// Create axios instance with default config
export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true, // Important for cookies/sessions
});

// Add token to requests if it exists
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("auth_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle token expiration
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("auth_token");
      localStorage.removeItem("hg_user");
      window.location.href = "/";
    }
    return Promise.reject(error);
  }
);

// Validation schemas
export const signupSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  email: z.string().trim().email("Invalid email address").max(255),
  password: z.string().min(6, "Password must be at least 6 characters").max(100),
});

export const loginSchema = z.object({
  email: z.string().trim().email("Invalid email address"),
  password: z.string().min(1, "Password is required"),
});

export type SignupData = z.infer<typeof signupSchema>;
export type LoginData = z.infer<typeof loginSchema>;

// API Response types
interface AuthResponse {
  success: boolean;
  token?: string;
  user?: {
    id: string;
    name: string;
    email: string;
  };
  message?: string;
}

// Auth API functions
export const authAPI = {
  signup: async (data: SignupData): Promise<AuthResponse> => {
    const validated = signupSchema.parse(data);
    const response = await api.post("/auth/signup", validated);
    return response.data;
  },

  login: async (data: LoginData): Promise<AuthResponse> => {
    const validated = loginSchema.parse(data);
    const response = await api.post("/auth/login", validated);
    return response.data;
  },

  logout: async (): Promise<void> => {
    await api.post("/auth/logout");
    localStorage.removeItem("auth_token");
    localStorage.removeItem("hg_user");
  },

  verifyToken: async (): Promise<AuthResponse> => {
    const response = await api.get("/auth/verify");
    return response.data;
  },

  getCurrentUser: async (): Promise<AuthResponse> => {
    const response = await api.get("/auth/me");
    return response.data;
  },
};
