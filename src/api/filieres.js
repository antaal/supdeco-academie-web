import { request } from './client'

/** @returns {Promise<import('../contrat').Filiere[]>} */
export const listerFilieres = () => request('/api/filieres')