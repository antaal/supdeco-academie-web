import { useQuery } from '@tanstack/react-query'
import { obtenirEtudiant } from '../api/etudiants'

export function useEtudiant(id) {
  return useQuery({
    queryKey: ['etudiants', 'detail', id],
    queryFn: () => obtenirEtudiant(id),
    enabled: Number.isInteger(id) && id > 0, // identifiant invalide : pas d'appel
  })
}