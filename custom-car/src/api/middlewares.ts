import {
  defineMiddlewares,
  authenticate,
} from "@medusajs/framework/http"
import { createCarSchema } from "./custom/cars/carsValidators"
import { resolveCustomerIdByActor } from "./custom/cars/middlewares/resolveCustomerIdByActor"
import { getCarsQuerySchema } from "./custom/cars/carsValidators"
import { validateQueryByActor } from "../api/custom/cars/middlewares/validateQueryByActor"
import { validateCarStructure } from "../api/custom/cars/middlewares/validateCarStructure"

export default defineMiddlewares({
  routes: [
    {
      matcher: "/custom*",
      method: ["POST", "PATCH", "GET", "DELETE"],
      middlewares: [authenticate(["user", "customer"], ["bearer", "session"])],
    },
    {
      matcher: "/custom/cars",
      method: ["POST"],
      middlewares: [
        resolveCustomerIdByActor(),
        validateCarStructure(createCarSchema),
        
      ],
    },
    {
      matcher: "/custom/cars",
      method: ["GET"],
      middlewares: [
        validateQueryByActor({
          customer: getCarsQuerySchema,
          user: getCarsQuerySchema,
        }),
      ],
    },
  ],
})