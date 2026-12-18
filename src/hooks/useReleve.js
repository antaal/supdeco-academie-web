import { useQuery } from '@tanstack/react-query'
import { monReleve } from '../api/releve'

export function useReleve() {
  return useQuery({
    queryKey: ['me', 'releve'],
    queryFn: monReleve,
  })
}