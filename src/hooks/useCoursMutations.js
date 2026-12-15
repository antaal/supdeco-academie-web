import { useMutation, useQueryClient } from '@tanstack/react-query'
import { creerCours, modifierCours, supprimerCours } from '../api/cours'

export function useCreerCours() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (c) => creerCours(c),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['cours'] }),
  })
}

export function useModifierCours() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, ...c }) => modifierCours(id, c),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['cours'] }),
  })
}

export function useSupprimerCours() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (id) => supprimerCours(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['cours'] }),
  })
}