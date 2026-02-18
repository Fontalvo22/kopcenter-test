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



  return res.status(201).json({ car })
}