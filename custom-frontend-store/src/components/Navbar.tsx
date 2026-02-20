"use client";

import { useAuth } from "@/context/AuthContext";

export default function Navbar() {
    const { logoutUser } = useAuth();

    return (
        <nav className="m3-top-app-bar">
            <div className="m3-top-app-bar-inner">
                <div className="m3-top-app-bar-title">
                    <div className="m3-top-app-bar-logo">C</div>
                    <span className="m3-top-app-bar-headline">Mi Carro</span>
                </div>
                <md-text-button onClick={logoutUser}>
                    <md-icon slot="icon">logout</md-icon>
                    Cerrar sesión
                </md-text-button>
            </div>
        </nav>
    );
}
