"use client";

export default function EmptyState({ onAdd }: { onAdd: () => void }) {
    return (
        <div className="empty-state">
            <div className="empty-icon">
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d="M19 9l-1.5-4.5A2 2 0 0015.6 3H8.4a2 2 0 00-1.9 1.5L5 9m14 0v9a2 2 0 01-2 2H7a2 2 0 01-2-2V9m14 0H5m4 4h6"
                    />
                </svg>
            </div>
            <h3 className="empty-title">No tienes un carro registrado</h3>
            <p className="empty-desc">
                Registra tu carro para gestionar su información desde aquí. ¡Es rápido y sencillo!
            </p>
            <button className="btn btn-primary btn-lg" onClick={onAdd}>
                <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                Registrar mi carro
            </button>
        </div>
    );
}
