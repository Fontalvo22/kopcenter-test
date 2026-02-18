import { 
  defineMiddlewares, 
  authenticate,
  validateAndTransformBody,
  MedusaNextFunction,
  MedusaResponse,
  MedusaRequest
} from "@medusajs/framework/http"
import { customerCarSchema } from "./custom/cars/carsValidators"
import { MedusaError } from "@medusajs/framework/utils"

export default defineMiddlewares({
  routes: [
    {
      matcher: "/custom*",
      method: ["POST", "PUT"],
      middlewares: [
        authenticate(["user", "customer"], ["bearer"]), 
      ],
    },
    {
      matcher: "/custom/cars",
      method: ["POST"],
      middlewares: [(req: MedusaRequest, res: MedusaResponse, next: MedusaNextFunction)=>{
        // Esto es para devolver un json consistente y facil de consumir
        // o mostrar el frontend o donde sea
        const parsed = customerCarSchema.safeParse(req.body)
        
        if (!parsed.success) {
          const flat = parsed.error.flatten()
          return res.status(400).json({
            errors: flat.fieldErrors,
            formErrors: flat.formErrors,
          })
        }

        (req as any).validatedBody = parsed.data

        next();
      }
      ]
    }
  ],

})