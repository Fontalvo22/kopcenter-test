import type {
  AuthenticatedMedusaRequest,
  MedusaNextFunction,
  MedusaResponse,
} from "@medusajs/framework/http"
import { Modules } from "@medusajs/framework/utils"

import CarModuleService from "../../../../modules/car/service"
import { CAR_MODULE } from "../../../../modules/car"

export const validateCarStructure = (schema: any) => {
  return async (
    req: AuthenticatedMedusaRequest,
    res: MedusaResponse,
    next: MedusaNextFunction
  ): Promise<void> => {
    const carService = req.scope.resolve<CarModuleService>(CAR_MODULE)

    const parsed = schema.safeParse(req.body)
    
    console.error(req.body);

    if (!parsed.success) {
      const flat = parsed.error.flatten()
      res.status(400).json({
        type: "invalid_data",
        errors: flat.fieldErrors,
        formErrors: flat.formErrors,
      })
      return
    }

    const customerModuleService = req.scope.resolve(Modules.CUSTOMER)

    // el doble !! es para que convierta el resultado en true
    // o false dependiendo de si encuentra un coche o no para
    // ese cliente, no nos interesa el coche en si, solo saber
    // si existe o no
    
    const customerExists = !! await customerModuleService.retrieveCustomer(parsed.data.customer_id as string);

    if (!customerExists) {
      res.status(400).json({
        type: "invalid_data",
        errors: { customer_id: ["El cliente no existe"] },
        formErrors: [],
      })
      return
    }

    const customerCars = await carService.listCars({ customer_id: parsed.data.customer_id as string })
    
    if (req.method != 'PATCH') {
      const customerAlreadyHaveACar = customerCars.length > 0
  
      if (customerAlreadyHaveACar) {
        res.status(400).json({
          type: "invalid_data",
          errors: { customer_id: ["El cliente ya tiene un coche asignado, solo se puede uno por cliente"] },
          formErrors: [],
        })
        return
      }      
    }


    req.body = parsed.data
    next()
  }
}