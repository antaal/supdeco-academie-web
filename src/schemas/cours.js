import { z } from 'zod'

// Mêmes limites que le DTO CoursRequest de l'API (@Size, @Min, @Max).
export const coursSchema = z.object({
  code: z
    .string()
    .trim()
    .min(1, 'Le code est obligatoire')
    .max(20, '20 caractères au plus'),
  intitule: z
    .string()
    .trim()
    .min(1, "L'intitulé est obligatoire")
    .max(150, '150 caractères au plus'),
  credits: z
    .number({ error: 'Saisissez un nombre' })
    .int('Un nombre entier')
    .min(1, 'Au moins 1 crédit')
    .max(30, '30 crédits au plus'),
})