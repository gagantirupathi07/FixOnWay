import api from "../services/api";

const authApi = {
    register: data => api.post("/auth/register", data),
    verifyEmail: data => api.post("/auth/verify-email", data),
    resendOtp: data => api.post("/auth/resend-otp", data),
    login: data => api.post("/auth/login", data),
    refresh: data => api.post("/auth/refresh", data),
    logout: data => api.post("/auth/logout", data),
    forgotPassword: data => api.post("/auth/forgot-password", data),
    resetPassword: data => api.post("/auth/reset-password", data),
    getMe: () => api.get("/auth/me")
};

export default authApi;