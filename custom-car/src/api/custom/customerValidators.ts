import { z } from "@medusajs/framework/zod"

export const customerSchema = z.object({
	company_name: z.string().min(1).optional(),
	first_name: z.string().min(1),
	last_name: z.string().min(1),
	email: z.string().email(),
	phone: z.string().min(5).optional(),
	has_account: z.boolean().optional(),
	metadata: z
		.object({
			notes: z.string().optional(),
		})
		.optional(),
	created_at: z.date().optional(),
	updated_at: z.date().optional(),
})




export type CustomerInput = z.infer<typeof customerSchema>
