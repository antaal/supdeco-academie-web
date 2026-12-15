/**
 * Décode (sans la vérifier : le client n'a pas la clé) la charge utile d'un JWT.
 * @returns {{ username: string, roles: string[], expiration: number } | null}
 * expiration en millisecondes
 */
export function decoderJeton(jeton) {
  try {
    const charge = jeton.split('.')[1]
    const base64 = charge.replace(/-/g, '+').replace(/_/g, '/')
    const octets = Uint8Array.from(atob(base64), (c) => c.charCodeAt(0))
    const json = JSON.parse(new TextDecoder().decode(octets)) // gère les accents
    const roles = json.roles.map((r) => r.replace('ROLE_', ''))
    return { username: json.sub, roles, expiration: json.exp * 1000 }
  } catch {
    return null
  }
}

export const estExpire = (u) => u.expiration <= Date.now()