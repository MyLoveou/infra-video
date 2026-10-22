import { z } from 'zod'

import { baseItemSchema } from '../../lib/schema'

export const novelDataSchema = z
  .object({
    author: z.string().optional(),
    platform: z.string().optional(),
    word_count: z.union([z.number(), z.string()]).optional(),
    status: z.string().optional(),
  })
  .catchall(z.unknown())

export const novelItemSchema = baseItemSchema.extend({
  data: novelDataSchema.optional().default({}),
})

export type NovelItem = z.infer<typeof novelItemSchema>
