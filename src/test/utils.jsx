import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { render } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { vi } from 'vitest'
import { AuthContext } from '../auth/context'

/** Affiche `ui` avec cache, routeur et utilisateur simulé (rôles au choix). */
export function renderAvecFournisseurs(ui, { roles = ['ADMIN'], route = '/' } = {}) {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } })
  const auth = {
    utilisateur: { username: 'test', roles, expiration: Date.now() + 3_600_000 },
    seConnecter: vi.fn(),
    seDeconnecter: vi.fn(),
    aRole: (...r) => r.some((x) => roles.includes(x)),
  }
  return render(
    <QueryClientProvider client={client}>
      <MemoryRouter initialEntries={[route]}>
        <AuthContext.Provider value={auth}>{ui}</AuthContext.Provider>
      </MemoryRouter>
    </QueryClientProvider>,
  )
}