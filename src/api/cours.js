import { request } from './client'

/** @returns {Promise<import('../contrat').Cours[]>} */
export const listerCours = () => request('/api/cours')

/** @returns {Promise<import('../contrat').Cours>} */
export const obtenirCours = (id) => request(`/api/cours/${id}`)