import { ExecArgs } from "@medusajs/framework/types"
import { Modules, ContainerRegistrationKeys } from "@medusajs/framework/utils"
import CarModuleService from "../modules/car/service"
import { CAR_MODULE } from "../modules/car"
import seedCarData from "./seeders/car-seeder"
import seedCustomerData from "./seeders/customer-seeder"


export default async function resetCarsAndCustomers({ container }: ExecArgs) {
  const carModuleService = container.resolve<CarModuleService>(CAR_MODULE)
  const customerModuleService = container.resolve(Modules.CUSTOMER)
  const logger = container.resolve(ContainerRegistrationKeys.LOGGER);

  // primero borra a los clientes y luego los carros
  const existingCustomers = await customerModuleService.listCustomers({})
  if (existingCustomers.length) {
    await customerModuleService.deleteCustomers(existingCustomers.map((c) => c.id))
  }

  const existingCars = await carModuleService.listCars({})
  
  if (existingCars.length) {
    await carModuleService.deleteCars(existingCars.map((c) => c.id))
  }


  // se ejecutan los seeders, primero customers, luego cars para asignar relaciones
  await seedCustomerData({ container, args: [] });
  await seedCarData({ container, args: [] });

  logger.info("Reset completado")
}