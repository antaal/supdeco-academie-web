/** Fabrique un JWT de test : la signature est fictive car le client ne la vérifie pas. */
export function fabriquerJeton(charge) {
  const octets = new TextEncoder().encode(JSON.stringify(charge))
  const b64 = btoa(String.fromCharCode(...octets))
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '')
  return `entete.${b64}.signature`
}