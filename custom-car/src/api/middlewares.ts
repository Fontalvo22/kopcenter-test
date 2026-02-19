import {
  defineMiddlewares,
  authenticate,
} from "@medusajs/framework/http"
import { customerCarSchema, adminCarsSchema } from "./custom/cars/carsValidators"
import { validateBodyByActor } from "../api/custom/cars/middlewares/validateBodyByActor"

export default defineMiddlewares({
  routes: [
    {
      matcher: "/custom*",
      method: ["POST", "PATCH", "GET", "DELETE"],
      middlewares: [authenticate(["user", "customer"], ["bearer"])],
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
  ],
})