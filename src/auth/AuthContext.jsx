import { useQueryClient } from '@tanstack/react-query'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { connexion } from '../api/auth'
import { definirSurNonAutorise } from '../api/client'
import { AuthContext } from './context'
import { decoderJeton, estExpire } from './jwt'
import { ecrireJeton, lireJeton } from './session'

export function AuthProvider({ children }) {
  const queryClient = useQueryClient()
  const [jeton, setJeton] = useState(lireJeton)

  // l'utilisateur est dérivé du jeton : on ne stocke pas deux fois l'information
  const utilisateur = useMemo(() => {
    const u = jeton ? decoderJeton(jeton) : null
    return u && !estExpire(u) ? u : null
  }, [jeton])

  const seDeconnecter = useCallback(() => {
    ecrireJeton(null)
    setJeton(null)
    queryClient.clear() // ne laisse aucune donnée de l'ancien utilisateur
  }, [queryClient])

  const seConnecter = useCallback(async (username, motDePasse) => {
    const reponse = await connexion(username, motDePasse)
    ecrireJeton(reponse.accessToken)
    setJeton(reponse.accessToken)
  }, [])

  // 401 renvoyé par l'API : la session n'est plus valable
  useEffect(() => {
    definirSurNonAutorise(seDeconnecter)
  }, [seDeconnecter])

  // déconnexion automatique à l'expiration du jeton
  useEffect(() => {
    if (!utilisateur) return
    const delai = utilisateur.expiration - Date.now()
    const minuteur = setTimeout(seDeconnecter, Math.max(delai, 0))
    return () => clearTimeout(minuteur) // nettoyage de l'effet
  }, [utilisateur, seDeconnecter])

  const aRole = useCallback(
    (...roles) => !!utilisateur && roles.some((r) => utilisateur.roles.includes(r)),
    [utilisateur],
  )

  const valeur = useMemo(
    () => ({ utilisateur, seConnecter, seDeconnecter, aRole }),
    [utilisateur, seConnecter, seDeconnecter, aRole],
  )

  return <AuthContext.Provider value={valeur}>{children}</AuthContext.Provider>
}