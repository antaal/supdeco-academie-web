import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { inscrire, listerInscriptions, saisirNote } from '../api/inscriptions'

const cle = (etudiantId) => ['etudiants', etudiantId, 'inscriptions']

export const useInscriptions = (etudiantId) =>
  useQuery({
    queryKey: cle(etudiantId),
    queryFn: () => listerInscriptions(etudiantId),
  })

export function useInscrire(etudiantId) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ coursId, annee }) => inscrire(etudiantId, coursId, annee),
    onSuccess: () => qc.invalidateQueries({ queryKey: cle(etudiantId) }),
  })
}

export function useSaisirNote(etudiantId) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, note }) => saisirNote(id, note),
    onSuccess: () => qc.invalidateQueries({ queryKey: cle(etudiantId) }),
  })
}