import type {
  MedusaRequest,
  MedusaResponse,
} from "@medusajs/framework/http"
import CarModuleService from "../../modules/car/service"
import { CAR_MODULE } from "../../modules/car"

export const POST = (req: MedusaRequest, res: MedusaResponse) => {
  res.json({
    message: "[POST] Hello world!",
  })
}