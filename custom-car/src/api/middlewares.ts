import {
  defineMiddlewares,
  authenticate,
} from "@medusajs/framework/http"
import { customerCarSchema, adminCarsSchema } from "./custom/cars/carsValidators"
import { validateBodyByActor } from "../api/custom/cars/middlewares/validateBodyByActor"
import { getCarsQuerySchema } from "./custom/cars/carsValidators"
import { validateQueryByActor } from "../api/custom/cars/middlewares/validateQueryByActor"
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
        validateBodyByActor({
          customer: customerCarSchema,
          user: adminCarsSchema,
        }),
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