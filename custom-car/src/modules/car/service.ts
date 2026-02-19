import { MedusaService } from "@medusajs/framework/utils"
import Car from "./models/Car";
import {
  InjectManager,
  MedusaContext,
} from "@medusajs/framework/utils"
import { Context } from "@medusajs/framework/types"
import { EntityManager } from "@medusajs/framework/mikro-orm/knex"

import { InferTypeOf, DAL } from "@medusajs/framework/types"

type CarType = InferTypeOf<typeof Car>

class CarModuleService extends MedusaService({
  Car,
}) {
  
  @InjectManager()
  async isLicensePlateUnique(
    plate: string,
    @MedusaContext() sharedContext?: Context<EntityManager>
  ): Promise<boolean> {
    const data = await sharedContext?.manager?.execute(
      "SELECT COUNT(*) as num FROM car WHERE plate = ?",
      [plate]
    )

    const count = parseInt(data?.[0]?.num || 0, 10)
    return count === 0
  }

  @InjectManager()
  async createCarForCustomer(carData, customerId): Promise<CarType> {
    
    carData.customer_id = customerId;

    const [car] = await this.createCars([carData])
    return car
  }

  @InjectManager()
  async createCarForAdminCustomer(carData): Promise<CarType> {
    const [car] = await this.createCars([carData])
    return car
  }

  @InjectManager()
  async fetchCarsByActor(
    actorType?: string,
    actorId?: string,
    @MedusaContext() sharedContext?: Context<EntityManager>
  ): Promise<CarType[]> {
    if (actorType === "customer") {
      return this.listCars({ customer_id: actorId }, {}, sharedContext)
    }

    if (actorType === "user") {
      return this.listCars({}, {}, sharedContext)
    }

    throw new Error("Actor no autorizado")
  }
}

export default CarModuleService