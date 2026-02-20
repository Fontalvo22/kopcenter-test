export type Car = {
  id: string
  color: string
  plate: string
  model: string
  brand: string
  year: number
  customer_id: string
}

export type MyModuleResponse = {
  cars: Array<Car>
}

export const isValidHex = (color: string): boolean => {
  return /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/.test(color)
}

export const getDisplayColor = (color: string): string => {
  return isValidHex(color) ? color : "#6b7280"
}

export const isLightColor = (hex: string): boolean => {
  if (!isValidHex(hex)) return false
  const c = hex.substring(1)
  const rgb = parseInt(c, 16)
  const r = (rgb >> 16) & 0xff
  const g = (rgb >> 8) & 0xff
  const b = (rgb >> 0) & 0xff
  const luma = 0.299 * r + 0.587 * g + 0.114 * b
  return luma > 186
}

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
]

export type CarDrawerProps = {
  car?: Car
  customerId: string
  open: boolean
  onOpenChange: (open: boolean) => void
  onSuccess: () => void
}