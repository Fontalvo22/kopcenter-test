import {
  defineMiddlewares,
  authenticate,
  MedusaNextFunction,
  MedusaResponse,
  MedusaRequest,
} from "@medusajs/framework/http"
import { createCarSchema } from "./custom/cars/carsValidators"
import { resolveCustomerIdByActor } from "./custom/cars/middlewares/resolveCustomerIdByActor"
import { getCarsQuerySchema } from "./custom/cars/carsValidators"
import { validateQueryByActor } from "../api/custom/cars/middlewares/validateQueryByActor"
import { validateCarStructure } from "../api/custom/cars/middlewares/validateCarStructure"
import cors from "cors"
import { parseCorsOrigins } from "@medusajs/framework/utils"
import { ConfigModule } from "@medusajs/types/dist/common/config-module"

export default defineMiddlewares({
  routes: [
    {
      matcher: "/custom*",
      method: ["POST", "PATCH", "GET", "DELETE", "OPTIONS"],
      middlewares: [
        (
          req: MedusaRequest, 
          res: MedusaResponse, 
          next: MedusaNextFunction
        ) => {
          const configModule: ConfigModule =
            req.scope.resolve("configModule")

          return cors({
            origin: parseCorsOrigins(
              configModule.projectConfig.http.authCors
            ),
            credentials: true,
          })(req, res, next)
        },
        authenticate(["user", "customer"], ["bearer", "session"]),

      ],
    },
    {
      matcher: "/custom/cars",
      method: ["POST", "PATCH"],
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