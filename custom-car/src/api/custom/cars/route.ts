import type { MedusaResponse, AuthenticatedMedusaRequest } from "@medusajs/framework/http"
import CarModuleService from "../../../modules/car/service"
import { CAR_MODULE } from "../../../modules/car"

export const POST = async (req: AuthenticatedMedusaRequest, res: MedusaResponse) => {
  const logger = req.scope.resolve("logger")
  
  const actorType = req.auth_context?.actor_type;
  const carService = req.scope.resolve(CAR_MODULE)
  let car;
  let customerId;

  if (actorType == 'customer') {
    customerId = req.auth_context?.actor_id;
    car = await carService.createCarForCustomer(req.validatedBody, customerId)
  }

  if (actorType == 'user') {
    car = await carService.createCarForAdminCustomer(req.validatedBody)
  }



  return res.status(201).json({ car })
}

export const GET = async (req: AuthenticatedMedusaRequest, res: MedusaResponse) => {
  const carService = req.scope.resolve(CAR_MODULE)
  const actorType = req.auth_context?.actor_type;
  let cars;

  if (actorType == 'customer') {
    const customerId = req.auth_context?.actor_id;
    cars = await carService.listCars(customerId)
  }

  // if (actorType == 'user') {
  //   cars = await carService.listCarsForAdminCustomer()
  // }

  return res.status(200).json({ cars });
}