// src/links/car-customer.ts
import { defineLink } from "@medusajs/framework/utils"
import CarModule from "../modules/car"
import CustomerModule from "@medusajs/medusa/customer"

export default defineLink(
  {
    linkable: CarModule.linkable.car.id,
    field: "customer_id",
    isList: false,
    isRequired: false, // el carro puede existir sin customer
  },
  {
    linkable: CustomerModule.linkable.customer.id,
    isList: false, // un customer puede no tener carro; si tiene, es uno
  },
  {
    readOnly: true, // no crea tabla de link, solo resuelve el customer
  }
);