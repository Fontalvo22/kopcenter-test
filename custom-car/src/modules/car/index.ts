import { Module } from "@medusajs/framework/utils"
import CarModuleService from "./service"

export const CAR_MODULE = "car"

export default Module(CAR_MODULE, {
  service: CarModuleService,
})