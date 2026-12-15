import { z } from 'zod'

export const etudiantSchema = z.object({
  matricule: z.string().trim().min(1, 'Le matricule est obligatoire'),
  nom: z.string().trim().min(1, 'Le nom est obligatoire'),
  prenom: z.string().trim().min(1, 'Le prénom est obligatoire'),
  email: z.email('Adresse e-mail invalide'),
  dateNaissance: z.string().optional(),
  filiereId: z.number({ error: 'Choisissez une filière' }),
})