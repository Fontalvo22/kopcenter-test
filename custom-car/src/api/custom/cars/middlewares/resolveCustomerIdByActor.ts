import type {
  AuthenticatedMedusaRequest,
  MedusaNextFunction,
  MedusaResponse,
} from "@medusajs/framework/http"

type ActorType = "customer" | "user"

export const resolveCustomerIdByActor = () => {
  return (
    req: AuthenticatedMedusaRequest,
    res: MedusaResponse,
    next: MedusaNextFunction
  ): void => {
    const actorType = req.auth_context?.actor_type as ActorType | undefined

    if (!actorType) {
      res.status(403).json({ message: "No autorizado" })
      return
    }

    const validatedBody = ((req as any).body ?? {}) as Record<string, unknown>
    const validatedQuery = ((req as any).validatedQuery ?? {}) as Record<string, unknown>

    let customerId: string | undefined

    if (actorType === "customer") {
      customerId = req.auth_context?.actor_id
      validatedBody.customer_id = customerId
    } else {
      customerId =
        (validatedBody.customer_id as string | undefined) ??
        (validatedQuery.customer_id as string | undefined)
    }

    if (!customerId) {
      res.status(400).json({
        type: "invalid_data",
        errors: { customer_id: ["customer_id es requerido para user/admin"] },
      })
      return
    }
    
    // lo dejé en el body ya que sino, debía extender el tipo de
    // MedusaRequest con una intersección o declaración de módulo
    req.body = validatedBody

    next()
  }
}