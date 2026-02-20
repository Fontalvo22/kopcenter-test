"use client";

import { useState, useEffect, useRef } from "react";
import { Car, CarFormData, PRESET_COLORS, isValidHex, getDisplayColor, isLightColor } from "@/lib/api";

type CarFormModalProps = {
    car?: Car | null;
    open: boolean;
    onClose: () => void;
    onSubmit: (data: CarFormData) => Promise<void>;
};

export default function CarFormModal({ car, open, onClose, onSubmit }: CarFormModalProps) {
    const isEditing = !!car;
    const dialogRef = useRef<HTMLElement & { close: () => void }>(null);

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

    // Handle dialog close events (e.g., pressing Escape)
    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;
        const handleClose = () => onClose();
        dialog.addEventListener("close", handleClose);
        return () => dialog.removeEventListener("close", handleClose);
    }, [onClose]);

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
        <md-dialog
            ref={dialogRef}
            open={open || undefined}
            style={{
                "--md-dialog-container-color": "var(--md-sys-color-surface-container-high)",
                maxWidth: "480px",
                width: "100%",
            } as React.CSSProperties}
        >
            <div slot="headline" style={{ padding: "20px" }}>
                {isEditing ? "Editar Carro" : "Registrar Carro"}
            </div>

            <form slot="content" id="car-form" onSubmit={handleSubmit} method="dialog">
                <div className="m3-dialog-form">
                    {error && (
                        <div className="m3-alert error">{error}</div>
                    )}

                    <md-outlined-text-field
                        label="Marca"
                        value={formData.brand}
                        onInput={(e: React.FormEvent<HTMLElement>) =>
                            setFormData({ ...formData, brand: (e.target as HTMLInputElement).value })
                        }
                        placeholder="Toyota, Ford, Chevrolet..."
                    />

                    <md-outlined-text-field
                        label="Modelo"
                        value={formData.model}
                        onInput={(e: React.FormEvent<HTMLElement>) =>
                            setFormData({ ...formData, model: (e.target as HTMLInputElement).value })
                        }
                        placeholder="Corolla, Mustang, Spark..."
                    />

                    <md-outlined-text-field
                        label="Año"
                        type="number"
                        value={String(formData.year)}
                        onInput={(e: React.FormEvent<HTMLElement>) =>
                            setFormData({ ...formData, year: Number((e.target as HTMLInputElement).value) })
                        }
                        min="1900"
                    />

                    <md-outlined-text-field
                        label="Placa"
                        value={formData.plate}
                        onInput={(e: React.FormEvent<HTMLElement>) =>
                            setFormData({ ...formData, plate: (e.target as HTMLInputElement).value.toUpperCase() })
                        }
                        placeholder="ABC-123"
                        style={{ fontFamily: "'Roboto Mono', monospace" } as React.CSSProperties}
                    />

                    <div>
                        <div style={{ fontSize: "12px", color: "var(--md-sys-color-on-surface-variant)", marginBottom: "8px" }}>
                            Color
                        </div>
                        <div className="m3-color-presets">
                            {PRESET_COLORS.map((preset) => (
                                <button
                                    key={preset.hex}
                                    type="button"
                                    className={`m3-color-preset-btn ${formData.color === preset.hex ? "selected" : ""}`}
                                    onClick={() => setFormData({ ...formData, color: preset.hex })}
                                    style={{
                                        backgroundColor: preset.hex,
                                        borderColor: isLightColor(preset.hex) ? "#d1d5db" : preset.hex,
                                    }}
                                    title={preset.name}
                                />
                            ))}
                        </div>
                        <div className="m3-color-input-row">
                            <md-outlined-text-field
                                label="Hex"
                                value={formData.color}
                                onInput={(e: React.FormEvent<HTMLElement>) =>
                                    setFormData({ ...formData, color: (e.target as HTMLInputElement).value })
                                }
                                placeholder="#FF0000"
                                error={formData.color ? !isValidHex(formData.color) : false}
                                error-text="Ingresa un color hexadecimal válido (ej: #FF0000)"
                                style={{ flex: 1 } as React.CSSProperties}
                            />
                            <div
                                className="m3-color-preview"
                                style={{ backgroundColor: getDisplayColor(formData.color) }}
                            />
                        </div>
                    </div>
                </div>
            </form>

            <div slot="actions" style={{ padding: "20px" }}>
                <md-text-button type="button" onClick={onClose}>
                    Cancelar
                </md-text-button>
                <md-filled-button
                    type="submit"
                    style={{padding:"10px"}}
                    onClick={handleSubmit}
                    disabled={!canSubmit}
                >
                    {isSubmitting ? (
                        <md-circular-progress
                            indeterminate
                                style={{
                                width: "20px",
                                height: "20px",
                                "--md-circular-progress-active-indicator-color": "var(--md-sys-color-on-primary)",
                            } as React.CSSProperties}
                        />
                    ) : isEditing ? (
                        "Guardar cambios"
                    ) : (
                        "Registrar carro"
                    )}
                </md-filled-button>
            </div>
        </md-dialog>
    );
}
