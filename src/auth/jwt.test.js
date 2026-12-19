import { describe, expect, it } from 'vitest'
import { fabriquerJeton } from '../test/jeton'
import { decoderJeton, estExpire } from './jwt'

describe('decoderJeton', () => {
  it("extrait le nom, les rôles et l'expiration", () => {
    const exp = Math.floor(Date.now() / 1000) + 3600
    const u = decoderJeton(fabriquerJeton({ sub: 'admin', roles: ['ROLE_ADMIN'], exp }))
    expect(u).toEqual({ username: 'admin', roles: ['ADMIN'], expiration: exp * 1000 })
    expect(estExpire(u)).toBe(false)
  })

  it('gère les caractères accentués', () => {
    const u = decoderJeton(
      fabriquerJeton({ sub: 'Aïssatou', roles: [], exp: 9999999999 }),
    )
    expect(u.username).toBe('Aïssatou')
  })

  it('renvoie null pour un jeton mal formé', () => {
    expect(decoderJeton('n-importe-quoi')).toBeNull()
  })

  it('détecte un jeton expiré', () => {
    const u = decoderJeton(fabriquerJeton({ sub: 'x', roles: [], exp: 1 }))
    expect(estExpire(u)).toBe(true)
  })
})