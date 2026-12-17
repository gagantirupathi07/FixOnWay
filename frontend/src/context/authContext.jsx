import { createContext, useContext, useEffect, useState } from "react";
import authApi from "../api/authApi";
import { clearTokens } from "../services/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    const saveAuth = data => {
        localStorage.setItem("accessToken", data.accessToken);
        localStorage.setItem("refreshToken", data.refreshToken);
        setUser(data.user);
    };

    const login = async credentials => {
        const response = await authApi.login(credentials);
        saveAuth(response.data);
        return response.data;
    };

    const logout = async () => {
        const refreshToken = localStorage.getItem("refreshToken");

        try {
            if (refreshToken) {
                await authApi.logout({ refreshToken });
            }
        } finally {
            clearTokens();
            setUser(null);
        }
    };

    useEffect(() => {
        const loadUser = async () => {
            const accessToken = localStorage.getItem("accessToken");
            const refreshToken = localStorage.getItem("refreshToken");

            if (!accessToken && !refreshToken) {
                setLoading(false);
                return;
            }

            try {
                const response = await authApi.getMe();
                setUser(response.data);
            } catch {
                clearTokens();
                setUser(null);
            } finally {
                setLoading(false);
            }
        };

        const handleLogout = () => {
            setUser(null);
        };

        window.addEventListener("auth:logout", handleLogout);
        loadUser();

        return () => {
            window.removeEventListener("auth:logout", handleLogout);
        };
    }, []);

    return (
        <AuthContext.Provider value={{ user, loading, login, logout, setUser }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    return useContext(AuthContext);
}