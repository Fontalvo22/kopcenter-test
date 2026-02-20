"use client";

export default function EmptyState({ onAdd }: { onAdd: () => void }) {
    return (
        <div className="m3-empty-state">
            <div className="m3-empty-icon">
                <md-icon>directions_car</md-icon>
            </div>
            <h3 className="m3-empty-title">No tienes un carro registrado</h3>
            <p className="m3-empty-desc">
                Registra tu carro para gestionar su información desde aquí. ¡Es rápido y sencillo!
            </p>
            <md-filled-button onClick={onAdd}>
                <md-icon slot="icon">add</md-icon>
                Registrar mi carro
            </md-filled-button>
        </div>
    );
}
