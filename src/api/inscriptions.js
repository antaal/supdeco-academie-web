import { request } from './client'

export const listerInscriptions = (etudiantId) =>
  request(`/api/etudiants/${etudiantId}/inscriptions`)

export const inscrire = (etudiantId, coursId, annee) =>
  request('/api/inscriptions', {
    method: 'POST',
    body: JSON.stringify({ etudiantId, coursId, anneeUniversitaire: annee }),
  })

export const saisirNote = (inscriptionId, note) =>
  request(`/api/inscriptions/${inscriptionId}/note`, {
    method: 'PATCH',
    body: JSON.stringify({ note }),
  })