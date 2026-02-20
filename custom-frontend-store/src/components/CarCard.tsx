"use client";

import { Car, getDisplayColor, isLightColor } from "@/lib/api";

type CarCardProps = {
    car: Car;
    onEdit: () => void;
};

export default function CarCard({ car, onEdit }: CarCardProps) {
    const colorHex = getDisplayColor(car.color);
    const lightColor = isLightColor(car.color);

    return (
        <div className="m3-car-card">
            <div className="m3-car-card-accent" style={{ background: `linear-gradient(90deg, ${colorHex}, ${colorHex}dd)` }} />
            <div className="m3-car-card-body">
                {/* Header: Brand & Model + Year */}
                <div className="m3-car-card-header">
                    <div>
                        <div className="m3-car-brand">{car.brand}</div>
                        <div className="m3-car-model">{car.model}</div>
                    </div>
                    <md-assist-chip label={String(car.year)} className="m3-car-year-chip" />
                </div>

                {/* Plate */}
                <div className="m3-car-plate">
                    <div className="m3-car-plate-text">{car.plate}</div>
                </div>

                {/* Color + Edit */}
                <div className="m3-car-footer">
                    <div className="m3-car-color-info">
                        <div
                            className="m3-car-color-dot"
                            style={{
                                backgroundColor: colorHex,
                                borderColor: lightColor ? "#d1d5db" : colorHex,
                            }}
                            title={car.color}
                        />
                        <span className="m3-car-color-hex">{car.color}</span>
                    </div>
                    <md-outlined-button onClick={onEdit}>
                        <md-icon slot="icon">edit</md-icon>
                        Editar
                    </md-outlined-button>
                </div>
            </div>
        </div>
    );
}
