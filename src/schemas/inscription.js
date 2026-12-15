import { z } from 'zod'

export const inscriptionSchema = z.object({
  coursId: z.number({ error: 'Choisissez un cours' }),
  annee: z
    .string()
    .regex(/^\d{4}-\d{4}$/, 'Format attendu : AAAA-AAAA (ex. 2025-2026)'),
})

export const noteSchema = z.object({
  note: z
    .number({ error: 'Saisissez une note' })
    .min(0, 'Minimum 0')
    .max(20, 'Maximum 20'),
})