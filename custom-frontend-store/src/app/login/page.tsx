"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import Link from "next/link";

export default function LoginPage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const { loginUser } = useAuth();
    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!email || !password) return;

        setIsLoading(true);
        setError("");

        try {
            await loginUser(email, password);
            router.push("/");
        } catch (err) {
            setError(err instanceof Error ? err.message : "Error al iniciar sesión");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="auth-page">
            <div className="auth-card">
                <div className="auth-header">
                    <div className="auth-logo">C</div>
                    <h1 className="auth-title">Bienvenido</h1>
                    <p className="auth-subtitle">Inicia sesión para gestionar tu carro</p>
                </div>

                <form className="auth-form" onSubmit={handleSubmit}>
                    {error && <div className="m3-alert error">{error}</div>}

                    <md-outlined-text-field
                        label="Correo electrónico"
                        type="email"
                        value={email}
                        onInput={(e: React.FormEvent<HTMLElement>) =>
                            setEmail((e.target as HTMLInputElement).value)
                        }
                        required
                    />

                    <md-outlined-text-field
                        label="Contraseña"
                        type="password"
                        value={password}
                        onInput={(e: React.FormEvent<HTMLElement>) =>
                            setPassword((e.target as HTMLInputElement).value)
                        }
                        required
                    />

                    <md-filled-button
                        type="submit"
                        disabled={isLoading || !email || !password}
                        style={{ width: "100%", marginTop: "8px" }}
                    >
                        {isLoading ? (
                            <md-circular-progress
                                indeterminate
                                style={{ width: "20px", height: "20px", "--md-circular-progress-active-indicator-color": "var(--md-sys-color-on-primary)" } as React.CSSProperties}
                            />
                        ) : (
                            "Iniciar sesión"
                        )}
                    </md-filled-button>
                </form>

                <div className="auth-footer">
                    ¿No tienes cuenta?{" "}
                    <Link href="/register">Regístrate aquí</Link>
                </div>
            </div>
        </div>
    );
}
