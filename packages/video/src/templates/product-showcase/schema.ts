import { z } from 'zod'

import { baseItemSchema } from '../../lib/schema'

export const productDataSchema = z
  .object({
    price: z.union([z.number(), z.string()]).optional(),
    original_price: z.union([z.number(), z.string()]).optional(),
    currency: z.string().optional(),
    seller: z.string().optional(),
    stock: z.union([z.number(), z.string()]).optional(),
  })
  .catchall(z.unknown())

export const productItemSchema = baseItemSchema.extend({
  data: productDataSchema.optional().default({}),
})

export type ProductItem = z.infer<typeof productItemSchema>
