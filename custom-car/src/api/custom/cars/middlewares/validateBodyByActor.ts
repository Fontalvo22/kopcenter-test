import type {
  AuthenticatedMedusaRequest,
  MedusaNextFunction,
  MedusaResponse,
} from "@medusajs/framework/http"
import type { z } from "@medusajs/framework/zod"
import CarModuleService from "../../../../modules/car/service"
type ActorType = "customer" | "user"
type SchemaMap = Partial<Record<ActorType, z.ZodTypeAny>>


export const validateBodyByActor = (schemas: SchemaMap) => {
  return (
    req: AuthenticatedMedusaRequest,
    res: MedusaResponse,
    next: MedusaNextFunction
  ): void => {
    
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

    const parsed = schema.safeParse(req.body)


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

    ;(req as any).validatedBody = parsed.data
    next()
  }
}