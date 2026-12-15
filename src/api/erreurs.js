import { ApiError } from './client'

/**
 * Rattache une erreur de l'API au formulaire :
 *  - 400 avec `erreurs` : un message sous chaque champ concerné ;
 *  - autre erreur (409, 404, réseau…) : un message général (`root.serveur`).
 * @param {unknown} e
 * @param {import('react-hook-form').UseFormSetError<any>} setError
 */
export function afficherErreurServeur(e, setError) {
  if (e instanceof ApiError && e.status === 400 && e.problem?.erreurs) {
    for (const [champ, message] of Object.entries(e.problem.erreurs)) {
      setError(champ, { type: 'server', message })
    }
    return
  }
  const message =
    e instanceof ApiError ? e.message : 'Impossible de joindre le serveur.'
  setError('root.serveur', { type: 'server', message })
}