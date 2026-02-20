// src/admin/widgets/cars-widget.tsx
import { defineWidgetConfig } from "@medusajs/admin-sdk"
import { DetailWidgetProps } from "@medusajs/types/dist/admin/extensions";
import { AdminCustomer } from "@medusajs/types/dist/http/customer/admin/entities";
import { Container, Heading, Text, Badge, Tooltip, Button, Input, Label, Drawer } from "@medusajs/ui"
import { adminSdk } from "../lib/sdk"
import { useQuery, useMutation } from "@tanstack/react-query"
import { useState } from "react"

type Car = {
  id: string
  color: string
  plate: string
  model: string
  brand: string
  year: number
  customer_id: string
}

type MyModuleResponse = {
  cars: Array<Car>
}

const isValidHex = (color: string): boolean => {
  return /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/.test(color)
}

const getDisplayColor = (color: string): string => {
  return isValidHex(color) ? color : "#6b7280"
}

const isLightColor = (hex: string): boolean => {
  if (!isValidHex(hex)) return false
  const c = hex.substring(1)
  const rgb = parseInt(c, 16)
  const r = (rgb >> 16) & 0xff
  const g = (rgb >> 8) & 0xff
  const b = (rgb >> 0) & 0xff
  const luma = 0.299 * r + 0.587 * g + 0.114 * b
  return luma > 186
}

const PRESET_COLORS = [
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

type EditCarDrawerProps = {
  car: Car
  open: boolean
  onOpenChange: (open: boolean) => void
  onSuccess: () => void
}

const EditCarDrawer = ({ car, open, onOpenChange, onSuccess }: EditCarDrawerProps) => {
  const [formData, setFormData] = useState({
    brand: car.brand,
    model: car.model,
    year: car.year,
    plate: car.plate,
    color: car.color,
  })

  const updateMutation = useMutation({
    mutationFn: async (data: Partial<Car> & { id: string; customer_id: string }) => {
      return await adminSdk.client.fetch(`/custom/cars`, {
        method: "PATCH",
        body: data,
      })
    },
    onSuccess: () => {
      onSuccess()
      onOpenChange(false)
    },
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    updateMutation.mutate({
      id: car.id,
      customer_id: car.customer_id,
      ...formData,
      year: Number(formData.year),
    })
  }

  return (
    <Drawer open={open} onOpenChange={onOpenChange}>
      <Drawer.Content>
        <Drawer.Header>
          <Drawer.Title>Edit Car</Drawer.Title>
        </Drawer.Header>
        <Drawer.Body className="p-4">
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div>
              <Label htmlFor="brand">Brand</Label>
              <Input
                id="brand"
                value={formData.brand}
                onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
                placeholder="Toyota, Ford, etc."
              />
            </div>
            <div>
              <Label htmlFor="model">Model</Label>
              <Input
                id="model"
                value={formData.model}
                onChange={(e) => setFormData({ ...formData, model: e.target.value })}
                placeholder="Corolla, Mustang, etc."
              />
            </div>
            <div>
              <Label htmlFor="year">Year</Label>
              <Input
                id="year"
                type="number"
                value={formData.year}
                onChange={(e) => setFormData({ ...formData, year: Number(e.target.value) })}
                min={1900}
              />
            </div>
            <div>
              <Label htmlFor="plate">Plate</Label>
              <Input
                id="plate"
                value={formData.plate}
                onChange={(e) => setFormData({ ...formData, plate: e.target.value })}
                placeholder="ABC-123"
              />
            </div>
            <div>
              <Label>Color</Label>
              <div className="flex flex-wrap gap-2 mt-2">
                {PRESET_COLORS.map((preset) => (
                  <Tooltip key={preset.hex} content={preset.name}>
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, color: preset.hex })}
                      className={`w-8 h-8 rounded-full border-2 transition-all cursor-pointer ${
                        formData.color === preset.hex
                          ? "ring-2 ring-ui-fg-interactive ring-offset-2"
                          : ""
                      }`}
                      style={{
                        backgroundColor: preset.hex,
                        borderColor: isLightColor(preset.hex) ? "#d1d5db" : preset.hex,
                      }}
                    />
                  </Tooltip>
                ))}
              </div>
              <div className="flex items-center gap-2 mt-3">
                <Input
                  id="color"
                  value={formData.color}
                  onChange={(e) => setFormData({ ...formData, color: e.target.value })}
                  placeholder="#FF0000"
                  className="flex-1 font-mono"
                />
                <div
                  className="w-10 h-10 rounded-md border border-ui-border-base shrink-0"
                  style={{ backgroundColor: getDisplayColor(formData.color) }}
                />
              </div>
              {!isValidHex(formData.color) && formData.color && (
                <Text className="text-ui-fg-error text-xs mt-1">
                  Enter a valid hex color (e.g., #FF0000)
                </Text>
              )}
            </div>
          </form>
        </Drawer.Body>
        <Drawer.Footer>
          <Drawer.Close asChild>
            <Button variant="secondary">Cancel</Button>
          </Drawer.Close>
          <Button
            onClick={handleSubmit}
            isLoading={updateMutation.isPending}
            disabled={!isValidHex(formData.color)}
          >
            Save Changes
          </Button>
        </Drawer.Footer>
      </Drawer.Content>
    </Drawer>
  )
}

const CarCard = ({ car, onEdit }: { car: Car; onEdit: () => void }) => {
  const colorHex = getDisplayColor(car.color)
  const lightColor = isLightColor(car.color)

  return (
    <div className="group relative rounded-lg border border-ui-border-base bg-ui-bg-subtle hover:bg-ui-bg-subtle-hover transition-all duration-200 overflow-hidden">
      {/* Color accent bar */}
      <div 
        className="absolute top-0 left-0 right-0 h-1"
        style={{ backgroundColor: colorHex }}
      />
      
      <div className="p-4 pt-5">
        {/* Header: Brand & Model */}
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1">
            <Text className="text-ui-fg-base font-semibold text-sm">
              {car.brand}
            </Text>
            <Text className="text-ui-fg-subtle text-xs">
              {car.model}
            </Text>
          </div>
          <Badge color="grey" size="xsmall" className="ml-2">
            {car.year}
          </Badge>
        </div>

        {/* Plate */}
        <div className="bg-ui-bg-base border border-ui-border-base rounded-md px-3 py-2 mb-3 text-center">
          <Text className="text-ui-fg-base font-mono font-bold tracking-wider text-sm">
            {car.plate}
          </Text>
        </div>

        {/* Color indicator */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Tooltip content={car.color}>
              <div 
                className="w-5 h-5 rounded-full border-2 shadow-sm cursor-help"
                style={{ 
                  backgroundColor: colorHex,
                  borderColor: lightColor ? "#d1d5db" : colorHex
                }}
              />
            </Tooltip>
            <Text className="text-ui-fg-muted text-xs font-mono">
              {car.color}
            </Text>
          </div>
          <Button variant="secondary" size="small" onClick={onEdit}>
            Edit
          </Button>
        </div>
      </div>
    </div>
  )
}

const EmptyState = () => (
  <div className="flex flex-col items-center justify-center py-8 px-4">
    <div className="w-12 h-12 rounded-full bg-ui-bg-subtle flex items-center justify-center mb-3">
      <svg 
        className="w-6 h-6 text-ui-fg-muted" 
        fill="none" 
        stroke="currentColor" 
        viewBox="0 0 24 24"
      >
        <path 
          strokeLinecap="round" 
          strokeLinejoin="round" 
          strokeWidth={1.5} 
          d="M8 7h8m-8 4h8m-4 4h4M5 3h14a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2z" 
        />
      </svg>
    </div>
    <Text className="text-ui-fg-muted text-sm">No cars registered</Text>
    <Text className="text-ui-fg-subtle text-xs">This customer doesn't have any cars yet</Text>
  </div>
)

const CarsWidget = ({ data: customer }: DetailWidgetProps<AdminCustomer>) => {
  const [editingCar, setEditingCar] = useState<Car | null>(null)
  
  const { data, isLoading, error, refetch } = useQuery<MyModuleResponse>({
    queryKey: ["cars", customer?.id],
    enabled: Boolean(customer?.id),
    queryFn: async () => {
      const data = (await adminSdk.client.fetch(
        `/custom/cars?customer_id=${customer.id}`
      )) as MyModuleResponse
      return data
    },
    refetchOnWindowFocus: true,
  })

  if (isLoading) {
    return (
      <Container className="divide-y p-0">
        <div className="flex items-center justify-between px-6 py-4">
          <Heading level="h2">Cars</Heading>
        </div>
        <div className="px-6 py-8 flex justify-center">
          <div className="animate-pulse flex space-x-4">
            <div className="h-24 w-48 bg-ui-bg-subtle rounded-lg"></div>
            <div className="h-24 w-48 bg-ui-bg-subtle rounded-lg"></div>
          </div>
        </div>
      </Container>
    )
  }

  if (error) {
    return (
      <Container className="divide-y p-0">
        <div className="flex items-center justify-between px-6 py-4">
          <Heading level="h2">Cars</Heading>
        </div>
        <div className="px-6 py-4">
          <Text className="text-ui-fg-error text-sm">Error loading cars</Text>
        </div>
      </Container>
    )
  }

  const cars = data?.cars ?? []

  return (
    <>
      <Container className="divide-y p-0">
        <div className="flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2">
            <Heading level="h2">Cars</Heading>
            {cars.length > 0 && (
              <Badge color="grey" size="xsmall">
                {cars.length}
              </Badge>
            )}
          </div>
        </div>
        
        {cars.length === 0 ? (
          <EmptyState />
        ) : (
          <div className="px-6 py-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {cars.map((car) => (
                <CarCard 
                  key={car.id} 
                  car={car} 
                  onEdit={() => setEditingCar(car)}
                />
              ))}
            </div>
          </div>
        )}
      </Container>

      {editingCar && (
        <EditCarDrawer
          car={editingCar}
          open={!!editingCar}
          onOpenChange={(open) => !open && setEditingCar(null)}
          onSuccess={() => refetch()}
        />
      )}
    </>
  )
}

export const config = defineWidgetConfig({
  // elige la zona donde quieres verlo
  zone: "customer.details.before",
})

export default CarsWidget