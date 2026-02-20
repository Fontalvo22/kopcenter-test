const API_BASE = process.env.NEXT_PUBLIC_MEDUSA_URL || "http://localhost:9000";
const PUBLISHABLE_KEY = process.env.NEXT_PUBLIC_PUBLISHABLE_KEY || "";

function getToken(): string | null {
    if (typeof window === "undefined") return null;
    return localStorage.getItem("jwt_token");
}

function setToken(token: string): void {
    localStorage.setItem("jwt_token", token);
}

function removeToken(): void {
    localStorage.removeItem("jwt_token");
}

async function fetchWithAuth(endpoint: string, options: RequestInit = {}) {
    const token = getToken();
    const headers: Record<string, string> = {
        "Content-Type": "application/json",
        "x-publishable-api-key": PUBLISHABLE_KEY,
        ...(options.headers as Record<string, string> || {}),
    };

    if (token) {
        headers["Authorization"] = `Bearer ${token}`;
    }

    const res = await fetch(`${API_BASE}${endpoint}`, {
        ...options,
        headers,
    });

    return res;
}

// ========== AUTH ==========

export async function login(email: string, password: string): Promise<{ token: string }> {
    const res = await fetch(`${API_BASE}/auth/customer/emailpass`, {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-publishable-api-key": PUBLISHABLE_KEY },
        body: JSON.stringify({ email, password }),
    });

    if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.message || "Invalid credentials");
    }

    const data = await res.json();
    const token = data.token;
    setToken(token);
    return { token };
}

export async function register(
    email: string,
    password: string,
    firstName: string,
    lastName: string
): Promise<void> {
    // Step 1: Get registration token
    const authRes = await fetch(`${API_BASE}/auth/customer/emailpass/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-publishable-api-key": PUBLISHABLE_KEY },
        body: JSON.stringify({ email, password }),
    });

    if (!authRes.ok) {
        const data = await authRes.json().catch(() => ({}));
        throw new Error(data.message || "Registration failed. Email may already be in use.");
    }

    const authData = await authRes.json();
    const registrationToken = authData.token;

    // Step 2: Create customer profile
    const customerRes = await fetch(`${API_BASE}/store/customers`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${registrationToken}`,
            "x-publishable-api-key": PUBLISHABLE_KEY,
        },
        body: JSON.stringify({
            first_name: firstName,
            last_name: lastName,
            email,
        }),
    });

    if (!customerRes.ok) {
        const data = await customerRes.json().catch(() => ({}));
        throw new Error(data.message || "Failed to create customer profile");
    }
}

export function logout(): void {
    removeToken();
}

export function isAuthenticated(): boolean {
    return !!getToken();
}

// ========== CAR ==========

export type Car = {
    id: string;
    color: string;
    plate: string;
    model: string;
    brand: string;
    year: number;
    customer_id?: string;
};

export type CarFormData = {
    color: string;
    plate: string;
    model: string;
    brand: string;
    year: number;
};

export async function getCar(): Promise<Car | null> {
    const res = await fetchWithAuth("/custom/cars");

    if (!res.ok) {
        if (res.status === 401) {
            removeToken();
            throw new Error("Session expired");
        }
        throw new Error("Failed to fetch car");
    }

    const data = await res.json();
    const cars = data.cars || [];
    return cars.length > 0 ? cars[0] : null;
}

export async function createCar(carData: CarFormData): Promise<Car> {
    const res = await fetchWithAuth("/custom/cars", {
        method: "POST",
        body: JSON.stringify(carData),
    });

    if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.message || data.error || "Failed to create car");
    }

    const data = await res.json();
    return data.car;
}

export async function updateCar(id: string, carData: CarFormData): Promise<Car> {
    const res = await fetchWithAuth("/custom/cars", {
        method: "PATCH",
        body: JSON.stringify({ id, ...carData }),
    });

    if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.message || data.error || "Failed to update car");
    }

    const data = await res.json();
    return data.car;
}

// ========== HELPERS ==========

export const PRESET_COLORS = [
    { name: "Rojo", hex: "#EF4444" },
    { name: "Naranja", hex: "#F97316" },
    { name: "Amarillo", hex: "#EAB308" },
    { name: "Verde", hex: "#22C55E" },
    { name: "Azul", hex: "#3B82F6" },
    { name: "Morado", hex: "#A855F7" },
    { name: "Rosa", hex: "#EC4899" },
    { name: "Negro", hex: "#1F2937" },
    { name: "Blanco", hex: "#F3F4F6" },
    { name: "Gris", hex: "#6B7280" },
    { name: "Plata", hex: "#9CA3AF" },
    { name: "Marrón", hex: "#92400E" },
];

export function isValidHex(color: string): boolean {
    return /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/.test(color);
}

export function getDisplayColor(color: string): string {
    return isValidHex(color) ? color : "#6b7280";
}

export function isLightColor(hex: string): boolean {
    if (!isValidHex(hex)) return false;
    const c = hex.substring(1);
    const rgb = parseInt(c, 16);
    const r = (rgb >> 16) & 0xff;
    const g = (rgb >> 8) & 0xff;
    const b = rgb & 0xff;
    const luma = 0.299 * r + 0.587 * g + 0.114 * b;
    return luma > 186;
}
