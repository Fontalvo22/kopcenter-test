import { ExecArgs } from "@medusajs/framework/types"
import { ContainerRegistrationKeys } from "@medusajs/framework/utils"
import { sdk } from "../../admin/lib/sdk"

const seedCustomerData = async ({ container }: ExecArgs) => {
  const { faker } = await import("@faker-js/faker")

  const logger = container?.resolve?.(ContainerRegistrationKeys.LOGGER) ?? console

  const customers = Array.from({ length: 30 }, () => {
    const first_name = faker.person.firstName()
    const last_name = faker.person.lastName()

    return {
      company_name: faker.company.name(),
      first_name,
      last_name,
      email: faker.internet.email({ firstName: first_name, lastName: last_name }),
      password: "Example201004!",
      phone: faker.phone.number(),
      metadata: {
        notes: faker.lorem.sentence(),
      },
    }
  })

  for (const customer of customers) {
    try {
      const token = await sdk.auth.register("customer", "emailpass", {
        email: customer.email,
        password: customer.password,
      })

      const { customer: createdCustomer } = await sdk.store.customer.create({email: customer.email, first_name: customer.first_name, last_name: customer.last_name, phone: customer.phone, company_name: customer.company_name, metadata: customer.metadata});

      logger?.info?.(`Cliente creado: ${createdCustomer.email}`)
    } catch (error: any) {
      if (error?.response?.status === 409) {
        logger?.warn?.(`Cliente ya existe, se omite: ${customer.email}`)
        continue
      }
      throw error
    }
  }

  logger?.info?.("Seed de customers completado")
}

export default seedCustomerData
