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
	// customer_id: z
	// 	.string({ invalid_type_error: "El customer_id debe ser un string" })
	// 	.nullable()
	// 	.optional(),
});

export type CarInput = z.infer<typeof customerCarSchema>
