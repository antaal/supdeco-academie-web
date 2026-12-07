import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { listerEtudiants } from '../api/etudiants'

/** Tout paramètre qui change le résultat figure dans la clé de requête. */
export function useEtudiants({ page, size, filiereCode }) {
  return useQuery({
    queryKey: ['etudiants', { page, size, filiereCode }],
    queryFn: () => listerEtudiants({ page, size, filiereCode }),
    placeholderData: keepPreviousData,
  })
}