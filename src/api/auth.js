import { request } from './client'

/** @returns {Promise<{ accessToken: string, tokenType: string }>} */
export const connexion = (username, motDePasse) =>
  request('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify({ username, motDePasse }),
  })