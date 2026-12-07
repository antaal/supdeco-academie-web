import { useQuery } from '@tanstack/react-query'
import { listerCours } from '../api/cours'

export function useCours() {
  return useQuery({
    queryKey: ['cours'],
    queryFn: listerCours,
  })
}