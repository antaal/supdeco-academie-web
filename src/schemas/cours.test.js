import { describe, expect, it } from 'vitest'
import { coursSchema } from './cours'

describe('coursSchema', () => {
  it('accepte un cours valide', () => {
    const r = coursSchema.safeParse({
      code: 'GL102',
      intitule: 'Spring Boot',
      credits: 4,
    })
    expect(r.success).toBe(true)
  })

  it('refuse un code vide avec un message clair', () => {
    const r = coursSchema.safeParse({ code: ' ', intitule: 'Spring Boot', credits: 4 })
    expect(r.success).toBe(false)
    expect(r.error?.issues[0].message).toBe('Le code est obligatoire')
  })

  it.each([0, -1, 31, 2.5])('refuse %s crédits', (credits) => {
    const r = coursSchema.safeParse({ code: 'GL102', intitule: 'X', credits })
    expect(r.success).toBe(false)
  })
})