"use client";

import { useAuth } from "@/context/AuthContext";

export default function Navbar() {
    const { logoutUser } = useAuth();

    return (
        <nav className="navbar">
            <div className="navbar-inner">
                <div className="navbar-brand">
                    <div className="navbar-logo">C</div>
                    <span className="navbar-title">Mi Carro</span>
                </div>
                <div className="navbar-actions">
                    <button className="btn btn-danger btn-sm" onClick={logoutUser}>
                        <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                        </svg>
                        Cerrar sesión
                    </button>
                </div>
            </div>
        </nav>
    );
}
