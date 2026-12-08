import { ApiError } from '../api/client'

/** Traduit une erreur technique en message compréhensible. */
export default function ErrorMessage({ error }) {
  let message = 'Une erreur est survenue.'
  if (error instanceof ApiError) {
    if (error.status === 401) message = 'Vous devez vous connecter.'
    else if (error.status === 403)
      message = "Vous n'avez pas le droit d'effectuer cette action."
    else if (error.status === 404) message = 'Ressource introuvable.'
    else if (error.status >= 500)
      message = 'Le serveur a rencontré un problème. Réessayez plus tard.'
    else message = error.message
  } else if (error instanceof TypeError) {
    message = "Impossible de joindre l'API (serveur arrêté ou origine refusée)."
  }
  return (
    <div className="erreur" role="alert">
      {message}
    </div>
  )
}