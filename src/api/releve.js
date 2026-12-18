import { request } from './client'

/** @returns {Promise<import('../contrat').Releve>} */
export const monReleve = () => request('/api/me/releve')