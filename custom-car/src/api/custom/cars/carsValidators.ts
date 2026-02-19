import { z } from "@medusajs/framework/zod"


export const customerCarSchema = z.object({
	id: z.string().min(1).optional(),
	color: z.string().min(1),
	plate: z.string().min(1),
	model: z.string().min(1),
	brand: z.string({
		invalid_type_error: "La marca debe ser un string",
	}).min(1),
	year: z.number().int().min(1900),
});

export const adminCarsSchema = customerCarSchema.extend({
    customer_id: z
      .string({
          required_error: "customer_id es obligatorio para admin",
          invalid_type_error: "customer_id debe ser string",
      })
      .min(1, "customer_id no puede estar vacío"),
})


export const getCarsQuerySchema = z.object({
	customer_id: z.string().min(1),
});

export type CarInput = z.infer<typeof customerCarSchema>
export type AdminCarInput = z.infer<typeof adminCarsSchema>
