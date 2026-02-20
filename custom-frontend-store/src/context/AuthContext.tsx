"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import {
    login as apiLogin,
    register as apiRegister,
    logout as apiLogout,
    isAuthenticated as checkAuth,
} from "@/lib/api";

type AuthContextType = {
    isAuthenticated: boolean;
    isLoading: boolean;
    loginUser: (email: string, password: string) => Promise<void>;
    registerUser: (email: string, password: string, firstName: string, lastName: string) => Promise<void>;
    logoutUser: () => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [isAuth, setIsAuth] = useState(false);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        setIsAuth(checkAuth());
        setIsLoading(false);
    }, []);

    const loginUser = useCallback(async (email: string, password: string) => {
        await apiLogin(email, password);
        setIsAuth(true);
    }, []);

    const registerUser = useCallback(
        async (email: string, password: string, firstName: string, lastName: string) => {
            await apiRegister(email, password, firstName, lastName);
        },
        []
    );

    const logoutUser = useCallback(() => {
        apiLogout();
        setIsAuth(false);
    }, []);

    return (
        <AuthContext.Provider
            value={{
                isAuthenticated: isAuth,
                isLoading,
                loginUser,
                registerUser,
                logoutUser,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const ctx = useContext(AuthContext);
    if (!ctx) throw new Error("useAuth must be used within AuthProvider");
    return ctx;
}
