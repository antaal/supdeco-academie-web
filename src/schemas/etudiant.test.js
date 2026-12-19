import { describe, expect, it } from 'vitest'
import { etudiantSchema } from './etudiant'
import { inscriptionSchema, noteSchema } from './inscription'

const valide = {
  matricule: 'ET001',
  nom: 'Ndiaye',
  prenom: 'Awa',
  email: 'awa@supdeco.sn',
  filiereId: 1,
}

describe('etudiantSchema', () => {
  it('accepte un étudiant valide', () => {
    expect(etudiantSchema.safeParse(valide).success).toBe(true)
  })

  it('refuse une adresse e-mail invalide', () => {
    const r = etudiantSchema.safeParse({ ...valide, email: 'pas-un-email' })
    expect(r.success).toBe(false)
    expect(r.error?.issues[0].message).toBe('Adresse e-mail invalide')
  })

  it('refuse une filière non choisie (NaN)', () => {
    const r = etudiantSchema.safeParse({ ...valide, filiereId: NaN })
    expect(r.success).toBe(false)
    expect(r.error?.issues[0].message).toBe('Choisissez une filière')
  })
})

describe('inscriptionSchema et noteSchema', () => {
  it.each(['2025-2026', '2024-2025'])("accepte l'année %s", (annee) => {
    expect(inscriptionSchema.safeParse({ coursId: 1, annee }).success).toBe(true)
  })

  it.each(['2025', '2025/2026', 'abcd-efgh'])("refuse l'année %s", (annee) => {
    expect(inscriptionSchema.safeParse({ coursId: 1, annee }).success).toBe(false)
  })

  it.each([0, 10.25, 20])('accepte la note %s', (note) => {
    expect(noteSchema.safeParse({ note }).success).toBe(true)
  })

  it.each([-0.5, 20.5])('refuse la note %s', (note) => {
    expect(noteSchema.safeParse({ note }).success).toBe(false)
  })
})