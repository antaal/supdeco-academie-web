import { request } from './client'

/** @returns {Promise<import('../contrat').Cours[]>} */
export const listerCours = () => request('/api/cours')

/** @returns {Promise<import('../contrat').Cours>} */
export const obtenirCours = (id) => request(`/api/cours/${id}`)
export const creerCours = (c) =>
  request('/api/cours', { method: 'POST', body: JSON.stringify(c) })

export const modifierCours = (id, c) =>
  request(`/api/cours/${id}`, { method: 'PUT', body: JSON.stringify(c) })

export const supprimerCours = (id) =>
  request(`/api/cours/${id}`, { method: 'DELETE' })