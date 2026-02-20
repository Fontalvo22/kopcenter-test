"use client";

import { useState, useEffect } from "react";
import { Car, CarFormData, PRESET_COLORS, isValidHex, getDisplayColor, isLightColor } from "@/lib/api";

type CarFormModalProps = {
    car?: Car | null;
    open: boolean;
    onClose: () => void;
    onSubmit: (data: CarFormData) => Promise<void>;
};

export default function CarFormModal({ car, open, onClose, onSubmit }: CarFormModalProps) {
    const isEditing = !!car;

    const [formData, setFormData] = useState<CarFormData>({
        brand: "",
        model: "",
        year: new Date().getFullYear(),
        plate: "",
        color: "#3B82F6",
    });

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        if (open) {
            setFormData({
                brand: car?.brand ?? "",
                model: car?.model ?? "",
                year: car?.year ?? new Date().getFullYear(),
                plate: car?.plate ?? "",
                color: car?.color ?? "#3B82F6",
            });
            setError("");
            setIsSubmitting(false);
        }
    }, [open, car]);

    if (!open) return null;

    const canSubmit =
        formData.brand.trim() !== "" &&
        formData.model.trim() !== "" &&
        formData.plate.trim() !== "" &&
        formData.year >= 1900 &&
        isValidHex(formData.color) &&
        !isSubmitting;

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!canSubmit) return;

        setIsSubmitting(true);
        setError("");

        try {
            await onSubmit({
                ...formData,
                year: Number(formData.year),
            });
            onClose();
        } catch (err) {
            setError(err instanceof Error ? err.message : "Error inesperado");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
            <div className="modal">
                <div className="modal-header">
                    <h2 className="modal-title">{isEditing ? "Editar Carro" : "Registrar Carro"}</h2>
                    <button className="modal-close" onClick={onClose}>
                        ✕
                    </button>
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="modal-body">
                        {error && (
                            <div className="auth-alert error">{error}</div>
                        )}

                        <div className="form-group">
                            <label className="form-label" htmlFor="brand">Marca</label>
                            <input
                                id="brand"
                                className="form-input"
                                value={formData.brand}
                                onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
                                placeholder="Toyota, Ford, Chevrolet..."
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label" htmlFor="model">Modelo</label>
                            <input
                                id="model"
                                className="form-input"
                                value={formData.model}
                                onChange={(e) => setFormData({ ...formData, model: e.target.value })}
                                placeholder="Corolla, Mustang, Spark..."
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label" htmlFor="year">Año</label>
                            <input
                                id="year"
                                className="form-input"
                                type="number"
                                value={formData.year}
                                onChange={(e) => setFormData({ ...formData, year: Number(e.target.value) })}
                                min={1900}
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label" htmlFor="plate">Placa</label>
                            <input
                                id="plate"
                                className="form-input mono"
                                value={formData.plate}
                                onChange={(e) => setFormData({ ...formData, plate: e.target.value.toUpperCase() })}
                                placeholder="ABC-123"
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label">Color</label>
                            <div className="color-presets">
                                {PRESET_COLORS.map((preset) => (
                                    <div key={preset.hex} className="tooltip-wrapper">
                                        <button
                                            type="button"
                                            className={`color-preset-btn ${formData.color === preset.hex ? "selected" : ""}`}
                                            onClick={() => setFormData({ ...formData, color: preset.hex })}
                                            style={{
                                                backgroundColor: preset.hex,
                                                borderColor: isLightColor(preset.hex) ? "#d1d5db" : preset.hex,
                                            }}
                                        />
                                        <span className="tooltip-text">{preset.name}</span>
                                    </div>
                                ))}
                            </div>
                            <div className="color-input-row">
                                <input
                                    className="form-input mono"
                                    style={{ flex: 1 }}
                                    value={formData.color}
                                    onChange={(e) => setFormData({ ...formData, color: e.target.value })}
                                    placeholder="#FF0000"
                                />
                                <div
                                    className="color-preview"
                                    style={{ backgroundColor: getDisplayColor(formData.color) }}
                                />
                            </div>
                            {formData.color && !isValidHex(formData.color) && (
                                <span className="form-error">Ingresa un color hexadecimal válido (ej: #FF0000)</span>
                            )}
                        </div>
                    </div>

                    <div className="modal-footer">
                        <button type="button" className="btn btn-secondary" onClick={onClose}>
                            Cancelar
                        </button>
                        <button type="submit" className="btn btn-primary" disabled={!canSubmit}>
                            {isSubmitting ? (
                                <span className="spinner spinner-sm" />
                            ) : isEditing ? (
                                "Guardar cambios"
                            ) : (
                                "Registrar carro"
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
