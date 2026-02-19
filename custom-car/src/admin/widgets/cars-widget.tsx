// src/admin/widgets/cars-widget.tsx
import { defineWidgetConfig } from "@medusajs/admin-sdk"
import { DetailWidgetProps } from "@medusajs/types/dist/admin/extensions";
import { AdminCustomer } from "@medusajs/types/dist/http/customer/admin/entities";
import { Container, Heading, Text } from "@medusajs/ui"

import { useEffect, useState } from "react";


const CarsWidget = ({data}: DetailWidgetProps<AdminCustomer>) => {

  const [cars, setCars] = useState([]);

  useEffect(() => {
    fetch('/custom/cars')
      .then(response => response.json())
      .then(data => setCars(data))
      .catch(error => console.error('Error fetching cars:', error));
    

    }, []);
    console.log(cars)

  console.log(data);
  return (
    <Container className="divide-y p-0">
      <div className="flex items-center justify-between px-6 py-4">
        <Heading level="h2">Cars</Heading>
      </div>
      <Text className="px-6 py-4">
        Aquí iría la información de tu módulo de coches.
      </Text>
    </Container>
  )
}

export const config = defineWidgetConfig({
  // elige la zona donde quieres verlo
  zone: "customer.details.before",
})

export default CarsWidget