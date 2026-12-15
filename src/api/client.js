import { lireJeton } from '../auth/session'

const BASE_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:8080'

/** Erreur HTTP de l'API : `status`, et `problem` (corps ProblemDetail) s'il existe. */
export class ApiError extends Error {
  constructor(status, problem) {
    super(problem?.detail ?? problem?.title ?? `Erreur HTTP ${status}`)
    this.name = 'ApiError'
    this.status = status
    this.problem = problem
  }
}

// Rappel appelé sur un 401 : le contexte d'authentification y branche la déconnexion
let surNonAutorise = null

export function definirSurNonAutorise(f) {
  surNonAutorise = f
}

/**
 * Appelle l'API et renvoie le JSON décodé ; lève une ApiError si le statut n'est pas 2xx.
 * @param {string} chemin par exemple '/api/cours'
 * @param {RequestInit} [options] méthode, corps, en-têtes
 * @returns {Promise<any>}
 */
export async function request(chemin, options = {}) {
  const headers = new Headers(options.headers)
  headers.set('Accept', 'application/json')
  if (options.body) headers.set('Content-Type', 'application/json')
  const jeton = lireJeton()
  if (jeton) headers.set('Authorization', `Bearer ${jeton}`)

  const reponse = await fetch(`${BASE_URL}${chemin}`, { ...options, headers })

  // Un mauvais mot de passe donne aussi 401 : /api/auth/ est exclu (pas de déconnexion)
  if (reponse.status === 401 && !chemin.startsWith('/api/auth/')) {
    surNonAutorise?.()
  }

  if (!reponse.ok) {
    let problem
    try {
      problem = await reponse.json()
    } catch {
      // corps absent ou non JSON : on garde seulement le statut
    }
    throw new ApiError(reponse.status, problem)
  }
  if (reponse.status === 204) return undefined
  return await reponse.json()
}