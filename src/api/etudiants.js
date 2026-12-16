import { request } from './client'

/**
 * @param {{ page: number, size: number, filiereCode?: string }} critere page : base 0
 * @returns {Promise<import('../contrat').Page<import('../contrat').Etudiant>>}
 */
export function listerEtudiants({ page, size, filiereCode }) {
  const params = new URLSearchParams({ page: String(page), size: String(size) })
  if (filiereCode) params.set('filiere', filiereCode)
  return request(`/api/etudiants?${params}`)
}
export const creerEtudiant = (e) =>
  request('/api/etudiants', { method: 'POST', body: JSON.stringify(e) })
export const obtenirEtudiant = (id) => request(`/api/etudiants/${id}`)