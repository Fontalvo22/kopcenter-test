"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { getCar, createCar, updateCar, Car, CarFormData } from "@/lib/api";
import Navbar from "@/components/Navbar";
import CarCard from "@/components/CarCard";
import CarFormModal from "@/components/CarFormModal";
import EmptyState from "@/components/EmptyState";

export default function HomePage() {
  const { isAuthenticated, isLoading: authLoading } = useAuth();
  const router = useRouter();

  const [car, setCar] = useState<Car | null>(null);
  const [isLoadingCar, setIsLoadingCar] = useState(true);
  const [error, setError] = useState("");

  // Modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  const fetchCar = useCallback(async () => {
    setIsLoadingCar(true);
    setError("");
    try {
      const data = await getCar();
      setCar(data);
    } catch (err) {
      if (err instanceof Error && err.message === "Session expired") {
        router.push("/login");
        return;
      }
      setError(err instanceof Error ? err.message : "Error al cargar el carro");
    } finally {
      setIsLoadingCar(false);
    }
  }, [router]);

  useEffect(() => {
    if (authLoading) return;
    if (!isAuthenticated) {
      router.push("/login");
      return;
    }
    fetchCar();
  }, [isAuthenticated, authLoading, router, fetchCar]);

  const handleCreate = () => {
    setIsEditing(false);
    setModalOpen(true);
  };

  const handleEdit = () => {
    setIsEditing(true);
    setModalOpen(true);
  };

  const handleSubmit = async (data: CarFormData) => {
    if (isEditing && car) {
      await updateCar(car.id, data);
    } else {
      await createCar(data);
    }
    await fetchCar();
  };

  // Don't render anything while checking auth
  if (authLoading) {
    return (
      <div className="auth-page">
        <md-circular-progress indeterminate style={{ width: "48px", height: "48px" } as React.CSSProperties} />
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  return (
    <>
      <Navbar />
      <main className="main-container">
        <div className="page-header">
          <h1 className="page-title">Mi Carro</h1>
          <p className="page-subtitle">Gestiona la información de tu vehículo</p>
        </div>

        {isLoadingCar ? (
          <div className="m3-skeleton" />
        ) : error ? (
          <div style={{ textAlign: "center", padding: "48px 0" }}>
            <div className="m3-alert error" style={{ display: "inline-block" }}>{error}</div>
            <div style={{ marginTop: 16 }}>
              <md-outlined-button onClick={fetchCar}>
                <md-icon slot="icon">refresh</md-icon>
                Reintentar
              </md-outlined-button>
            </div>
          </div>
        ) : car ? (
          <CarCard car={car} onEdit={handleEdit} />
        ) : (
          <EmptyState onAdd={handleCreate} />
        )}
      </main>

      <CarFormModal
        car={isEditing ? car : null}
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={handleSubmit}
      />
    </>
  );
}
