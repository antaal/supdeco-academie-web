import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

vi.mock('../auth/session', () => ({
  lireJeton: vi.fn(),
}))

import { lireJeton } from '../auth/session'
import { ApiError, definirSurNonAutorise, request } from './client'

function reponseJson(corps, init = {}) {
  return new Response(JSON.stringify(corps), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
    ...init,
  })
}

describe('request', () => {
  beforeEach(() => {
    vi.stubGlobal('fetch', vi.fn())
    lireJeton.mockReturnValue(null)
    definirSurNonAutorise(null)
  })

  afterEach(() => {
    vi.unstubAllGlobals()
    vi.resetAllMocks()
  })

  it("n'ajoute pas d'en-tête Authorization sans jeton", async () => {
    fetch.mockResolvedValue(reponseJson({ ok: true }))
    await request('/api/cours')
    const [, options] = fetch.mock.calls[0]
    expect(options.headers.get('Authorization')).toBeNull()
  })

  it('ajoute le jeton en en-tête Authorization', async () => {
    lireJeton.mockReturnValue('abc.def.ghi')
    fetch.mockResolvedValue(reponseJson([]))
    await request('/api/cours')
    const [, options] = fetch.mock.calls[0]
    expect(options.headers.get('Authorization')).toBe('Bearer abc.def.ghi')
  })

  it('ajoute Content-Type quand un corps est fourni', async () => {
    fetch.mockResolvedValue(reponseJson({ id: 1 }))
    await request('/api/cours', { method: 'POST', body: JSON.stringify({ code: 'GL1' }) })
    const [, options] = fetch.mock.calls[0]
    expect(options.headers.get('Content-Type')).toBe('application/json')
  })

  it("lève une ApiError avec le detail du problem si le statut n'est pas 2xx", async () => {
    fetch.mockResolvedValue(reponseJson({ detail: 'Cours introuvable' }, { status: 404 }))
    await expect(request('/api/cours/999')).rejects.toMatchObject({
      status: 404,
      message: 'Cours introuvable',
    })
  })

  it('appelle surNonAutorise sur un 401 hors /api/auth/', async () => {
    const surNonAutorise = vi.fn()
    definirSurNonAutorise(surNonAutorise)
    fetch.mockResolvedValue(reponseJson({}, { status: 401 }))
    await expect(request('/api/cours')).rejects.toThrow(ApiError)
    expect(surNonAutorise).toHaveBeenCalled()
  })

  it("n'appelle pas surNonAutorise pour un 401 sur /api/auth/", async () => {
    const surNonAutorise = vi.fn()
    definirSurNonAutorise(surNonAutorise)
    fetch.mockResolvedValue(reponseJson({}, { status: 401 }))
    await expect(request('/api/auth/login')).rejects.toThrow(ApiError)
    expect(surNonAutorise).not.toHaveBeenCalled()
  })

  it('renvoie undefined pour une réponse 204', async () => {
    fetch.mockResolvedValue(new Response(null, { status: 204 }))
    await expect(request('/api/cours/1', { method: 'DELETE' })).resolves.toBeUndefined()
  })
})