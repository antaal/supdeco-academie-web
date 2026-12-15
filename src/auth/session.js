const CLE = 'academie.jeton'

export function lireJeton() {
  try {
    return sessionStorage.getItem(CLE)
  } catch {
    return null
  }
}

export function ecrireJeton(jeton) {
  try {
    if (jeton) sessionStorage.setItem(CLE, jeton)
    else sessionStorage.removeItem(CLE)
  } catch {
    // stockage indisponible (navigation privée stricte) : la session reste en mémoire
  }
}