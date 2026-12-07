import { useQuery } from '@tanstack/react-query'
import { listerFilieres } from '../api/filieres'

export function useFilieres() {
  return useQuery({
    queryKey: ['filieres'],
    queryFn: listerFilieres,
    staleTime: 5 * 60_000, // une filière change rarement : 5 minutes sans appel
  })
}