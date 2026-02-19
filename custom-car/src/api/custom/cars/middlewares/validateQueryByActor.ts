import type {
  AuthenticatedMedusaRequest,
  MedusaNextFunction,
  MedusaResponse,
} from "@medusajs/framework/http"
import type { z } from "@medusajs/framework/zod"

type ActorType = "customer" | "user"
type SchemaMap = Partial<Record<ActorType, z.ZodTypeAny>>


export const validateQueryByActor = (schemas: SchemaMap) => {
  return (
    req: AuthenticatedMedusaRequest,
    res: MedusaResponse,
    next: MedusaNextFunction
  ): void => {
    
    const availableActorTypes = ['customer', 'user'];

    const actorType = req.auth_context?.actor_type as ActorType | undefined

    if (!actorType) {
      res.status(401).json({ message: "No autenticado" })
      return
    }

    const schema = schemas[actorType]

    if (!schema) {
      res.status(403).json({ message: `Actor '${actorType}' no permitido` })
      return
    }

    let parsed;
    
    if (actorType == 'user') {
      parsed = schema.safeParse(req.query)
    }
    
    if (actorType == 'customer') {
      parsed = schema.safeParse({customer_id: req.auth_context?.actor_id})
    }


    // Esto es para devolver un json consistente y facil de consumir
    // o mostrar el frontend o donde sea
    
    if (!parsed.success) {
      const flat = parsed.error.flatten()
      res.status(400).json({
        type: "invalid_data",
        errors: flat.fieldErrors,
        formErrors: flat.formErrors,
      })
      return
    }

    ;(req as any).validatedQuery = parsed.data
    next()
  }
}