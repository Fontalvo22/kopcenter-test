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
  async createCarForCustomer(carData): Promise<CarType> {
    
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
    customerId?: string,
    @MedusaContext() sharedContext?: Context<EntityManager>
  ): Promise<CarType[]> {
    
    
    return this.listCars({ customer_id: customerId }, {}, sharedContext)
    
  }

  @InjectManager()
  async updateCar(data): Promise<CarType> {
    
    const { customer_id, ...payload } = data
    const carsList = await this.listCars({ customer_id: customer_id })

    const car = carsList[0]

    let updatedCar = await this.updateCars({ id: car.id, ...payload })
    
    return updatedCar
  }
}

export default CarModuleService