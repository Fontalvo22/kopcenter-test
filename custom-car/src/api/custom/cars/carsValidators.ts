import { z } from "@medusajs/framework/zod"


export const createCarSchema = z.object({
	id: z.string().min(1).optional(),
	color: z.string().min(1),
	plate: z.string().min(1),
	model: z.string().min(1),
	brand: z.string({
		invalid_type_error: "La marca debe ser un string",
	}).min(1),
	year: z.number().int().min(1900),
	customer_id: z.string().min(1).optional(),
});




export const getCarsQuerySchema = z.object({
	customer_id: z.string().min(1),
});

export type CarInput = z.infer<typeof createCarSchema>
export type AdminCarInput = z.infer<typeof createCarSchema>
