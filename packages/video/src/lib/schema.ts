import { z } from 'zod'

export const videoOptionsSchema = z.object({
  width: z.number().int().positive(),
  height: z.number().int().positive(),
  fps: z.number().int().positive(),
  theme: z.string().optional(),
  durationPerItem: z.number().positive().optional(),
  transitionFrames: z.number().int().nonnegative().optional(),
  backgroundMusic: z.string().optional(),
})

export const baseItemSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  subtitle: z.string().optional(),
  cover: z.string().optional(),
  description: z.string().optional(),
  tags: z.array(z.string()).optional().default([]),
  data: z.record(z.string(), z.unknown()).optional().default({}),
})
