import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { act, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { fabriquerJeton } from '../test/jeton'
import { AuthProvider } from './AuthContext'
import { useAuth } from './useAuth'

vi.mock('../api/auth', () => ({
  connexion: vi.fn(),
}))
vi.mock('./session', () => ({
  lireJeton: vi.fn(() => null),
  ecrireJeton: vi.fn(),
}))

import { ecrireJeton, lireJeton } from './session'

function Sonde() {
  const { utilisateur, seDeconnecter } = useAuth()
  return (
    <div>
      <p>{utilisateur ? `Connecté : ${utilisateur.username}` : 'Déconnecté'}</p>
      <p>{utilisateur ? utilisateur.roles.join(',') : ''}</p>
      <button onClick={seDeconnecter}>Se déconnecter</button>
    </div>
  )
}

function afficherAvecFournisseur() {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } })
  return render(
    <QueryClientProvider client={client}>
      <AuthProvider>
        <Sonde />
      </AuthProvider>
    </QueryClientProvider>,
  )
}

describe('AuthProvider', () => {
  beforeEach(() => {
    vi.useFakeTimers()
    lireJeton.mockReturnValue(null)
  })

  afterEach(() => {
    vi.useRealTimers()
    vi.resetAllMocks()
  })

  it('démarre déconnecté quand aucun jeton n’est stocké', () => {
    afficherAvecFournisseur()
    expect(screen.getByText('Déconnecté')).toBeInTheDocument()
  })

  it('décode le jeton stocké au démarrage (rôles sans préfixe ROLE_)', () => {
    const jeton = fabriquerJeton({
      sub: 'GL-2026-001',
      roles: ['ROLE_ETUDIANT'],
      exp: Math.floor((Date.now() + 3_600_000) / 1000),
    })
    lireJeton.mockReturnValue(jeton)
    afficherAvecFournisseur()
    expect(screen.getByText('Connecté : GL-2026-001')).toBeInTheDocument()
    expect(screen.getByText('ETUDIANT')).toBeInTheDocument()
  })

  it('se déconnecte automatiquement quand le jeton expire', () => {
    const jeton = fabriquerJeton({
      sub: 'GL-2026-001',
      roles: ['ROLE_ETUDIANT'],
      exp: Math.floor((Date.now() + 1000) / 1000),
    })
    lireJeton.mockReturnValue(jeton)
    afficherAvecFournisseur()
    expect(screen.getByText(/Connecté/)).toBeInTheDocument()

    act(() => {
      vi.advanceTimersByTime(1500)
    })

    expect(screen.getByText('Déconnecté')).toBeInTheDocument()
    expect(ecrireJeton).toHaveBeenCalledWith(null)
  })

  it('se déconnecte quand on clique sur « Se déconnecter »', async () => {
    vi.useRealTimers()
    const user = userEvent.setup()
    const jeton = fabriquerJeton({
      sub: 'GL-2026-001',
      roles: ['ROLE_ADMIN'],
      exp: Math.floor((Date.now() + 3_600_000) / 1000),
    })
    lireJeton.mockReturnValue(jeton)
    afficherAvecFournisseur()

    await user.click(screen.getByRole('button', { name: 'Se déconnecter' }))

    expect(screen.getByText('Déconnecté')).toBeInTheDocument()
  })
})