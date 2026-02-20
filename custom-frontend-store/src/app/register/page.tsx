"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import Link from "next/link";

export default function RegisterPage() {
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const { registerUser } = useAuth();
    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!firstName || !lastName || !email || !password) return;

        setIsLoading(true);
        setError("");
        setSuccess("");

        try {
            await registerUser(email, password, firstName, lastName);
            setSuccess("¡Cuenta creada exitosamente! Redirigiendo al login...");
            setTimeout(() => router.push("/login"), 2000);
        } catch (err) {
            setError(err instanceof Error ? err.message : "Error al registrarse");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="auth-page">
            <div className="auth-card">
                <div className="auth-header">
                    <div className="auth-logo">C</div>
                    <h1 className="auth-title">Crear cuenta</h1>
                    <p className="auth-subtitle">Regístrate para gestionar tu carro</p>
                </div>

                <form className="auth-form" onSubmit={handleSubmit}>
                    {error && <div className="m3-alert error">{error}</div>}
                    {success && <div className="m3-alert success">{success}</div>}

                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                        <md-outlined-text-field
                            label="Nombre"
                            value={firstName}
                            onInput={(e: React.FormEvent<HTMLElement>) =>
                                setFirstName((e.target as HTMLInputElement).value)
                            }
                            required
                        />
                        <md-outlined-text-field
                            label="Apellido"
                            value={lastName}
                            onInput={(e: React.FormEvent<HTMLElement>) =>
                                setLastName((e.target as HTMLInputElement).value)
                            }
                            required
                        />
                    </div>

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
                        disabled={isLoading || !firstName || !lastName || !email || !password}
                        style={{ width: "100%", marginTop: "8px" }}
                    >
                        {isLoading ? (
                            <md-circular-progress
                                indeterminate
                                style={{ width: "20px", height: "20px", "--md-circular-progress-active-indicator-color": "var(--md-sys-color-on-primary)" } as React.CSSProperties}
                            />
                        ) : (
                            "Crear cuenta"
                        )}
                    </md-filled-button>
                </form>

                <div className="auth-footer">
                    ¿Ya tienes cuenta?{" "}
                    <Link href="/login">Inicia sesión</Link>
                </div>
            </div>
        </div>
    );
}
