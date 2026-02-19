import type { MedusaResponse, AuthenticatedMedusaRequest } from "@medusajs/framework/http"

export const POST = async (req: AuthenticatedMedusaRequest, res: MedusaResponse) => {
  
  try {
    
  
  const actorType = req.auth_context?.actor_type;
  const carService = req.scope.resolve("car")
  let car;

  // separé la lógica de creación dependiendo del actor,
  // ya que a futuro se puede desear que, por ejemplo, se envíe un
  // email solo al admin, o se asocie la acción a un admin especifico, etc
  // Pero de momento, hacen lo mismo

  if (actorType == 'customer') {
    car = await carService.createCarForCustomer(req.body)
  }
  if (actorType == 'user') {
    car = await carService.createCarForAdminCustomer(req.body)
  }

  return res.status(201).json({ car })
  } catch (error) {
    return res.status(500).json({ error: error.message })
  }
}

export const GET = async (req: AuthenticatedMedusaRequest, res: MedusaResponse) => {
  const actorType = req.auth_context?.actor_type
  const validatedQuery = (req as any).validatedQuery as
    | { customer_id?: string }
    | undefined

  const customerId =
    actorType === "user"
      ? validatedQuery?.customer_id
      : req.auth_context?.actor_id

  const carService = req.scope.resolve("car")

  const cars = await carService.fetchCarsByActor(customerId)

  return res.status(200).json({ cars })
}

export const PATCH = async (req: AuthenticatedMedusaRequest, res: MedusaResponse) => {
  try {
    
    const carService = req.scope.resolve("car")
    
    const updatedCar = await carService.updateCar(req.body)
    
    return res.status(200).json({ car: updatedCar })
  } catch (error) {
    return res.status(500).json({ error: error.message })
  }
}
