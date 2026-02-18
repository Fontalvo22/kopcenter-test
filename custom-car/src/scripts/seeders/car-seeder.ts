import { ExecArgs } from "@medusajs/framework/types"
import { CAR_MODULE } from "../../modules/car";
import CarModuleService from "../../modules/car/service"
import { Modules } from "@medusajs/framework/utils"

const seedCarData = async ({ container }: ExecArgs) => {

  const { faker } = await import("@faker-js/faker")

  const carModuleService = container.resolve<CarModuleService>(CAR_MODULE)
  const customerModuleService = container.resolve(Modules.CUSTOMER)
  const availableCustomers = await customerModuleService.listCustomers({})

  // Lista de IDs barajada para asignar un customer único por carro



  const cars = Array.from({ length: 100 }, () => ({
    id: `car_${faker.string.uuid()}`,
    color: faker.vehicle.color(),
    plate: faker.string.alphanumeric({ length: 3, casing: "upper" }) + "-" + faker.string.numeric(3),
    model: faker.vehicle.model(),
    brand: faker.vehicle.manufacturer(),
    year: faker.number.int({ min: 1990, max: new Date().getFullYear() }),
    // Asigna un customer único y lo elimina de la lista; si se acaban, queda null
    customer_id: availableCustomers.length > 0 ? availableCustomers.pop()?.id ?? null : null,
  }))


  
  
  console.log("Seed completado")
  await carModuleService.createCars(cars)
}

export default seedCarData