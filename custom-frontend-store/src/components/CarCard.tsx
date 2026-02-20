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
        <div className="car-card">
            <div className="car-card-accent" style={{ background: `linear-gradient(90deg, ${colorHex}, ${colorHex}dd)` }} />
            <div className="car-card-body">
                {/* Header: Brand & Model + Year */}
                <div className="car-card-header">
                    <div>
                        <div className="car-brand">{car.brand}</div>
                        <div className="car-model">{car.model}</div>
                    </div>
                    <span className="car-year-badge">{car.year}</span>
                </div>

                {/* Plate */}
                <div className="car-plate">
                    <div className="car-plate-text">{car.plate}</div>
                </div>

                {/* Color + Edit */}
                <div className="car-footer">
                    <div className="car-color-info">
                        <div className="tooltip-wrapper">
                            <div
                                className="car-color-dot"
                                style={{
                                    backgroundColor: colorHex,
                                    borderColor: lightColor ? "#d1d5db" : colorHex,
                                }}
                            />
                            <span className="tooltip-text">{car.color}</span>
                        </div>
                        <span className="car-color-hex">{car.color}</span>
                    </div>
                    <button className="btn btn-secondary btn-sm" onClick={onEdit}>
                        <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                        </svg>
                        Editar
                    </button>
                </div>
            </div>
        </div>
    );
}
