import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { ApiError } from '../api/client'
import LoginPage from './LoginPage'

const seConnecter = vi.fn()
let utilisateur = null

vi.mock('../auth/useAuth', () => ({
  useAuth: () => ({ utilisateur, seConnecter }),
}))

function afficher(route = '/login') {
  return render(
    <MemoryRouter initialEntries={[route]}>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/" element={<p>Accueil</p>} />
      </Routes>
    </MemoryRouter>,
  )
}

describe('LoginPage', () => {
  beforeEach(() => {
    utilisateur = null
    seConnecter.mockReset()
  })

  it('redirige vers « / » si déjà connecté', () => {
    utilisateur = { username: 'GL-2026-001', roles: ['ETUDIANT'] }
    afficher()
    expect(screen.getByText('Accueil')).toBeInTheDocument()
  })

  it('affiche les erreurs de validation sans appeler seConnecter', async () => {
    const user = userEvent.setup()
    afficher()
    await user.click(screen.getByRole('button', { name: 'Se connecter' }))

    expect(await screen.findByText('Identifiant obligatoire')).toBeInTheDocument()
    expect(screen.getByText('Mot de passe obligatoire')).toBeInTheDocument()
    expect(seConnecter).not.toHaveBeenCalled()
  })

  it('se connecte et redirige vers la page demandée', async () => {
    const user = userEvent.setup()
    seConnecter.mockResolvedValue(undefined)
    afficher()

    await user.type(screen.getByLabelText('Identifiant'), 'GL-2026-001')
    await user.type(screen.getByLabelText('Mot de passe'), 'Etu#2026')
    await user.click(screen.getByRole('button', { name: 'Se connecter' }))

    expect(seConnecter).toHaveBeenCalledWith('GL-2026-001', 'Etu#2026')
    expect(await screen.findByText('Accueil')).toBeInTheDocument()
  })

  it('affiche un message dédié sur identifiants incorrects (401)', async () => {
    const user = userEvent.setup()
    seConnecter.mockRejectedValue(new ApiError(401, { detail: 'Unauthorized' }))
    afficher()

    await user.type(screen.getByLabelText('Identifiant'), 'GL-2026-001')
    await user.type(screen.getByLabelText('Mot de passe'), 'mauvais')
    await user.click(screen.getByRole('button', { name: 'Se connecter' }))

    expect(
      await screen.findByText('Identifiant ou mot de passe incorrect.'),
    ).toBeInTheDocument()
  })

  it('affiche un message générique sur une autre erreur', async () => {
    const user = userEvent.setup()
    seConnecter.mockRejectedValue(new ApiError(500, {}))
    afficher()

    await user.type(screen.getByLabelText('Identifiant'), 'GL-2026-001')
    await user.type(screen.getByLabelText('Mot de passe'), 'Etu#2026')
    await user.click(screen.getByRole('button', { name: 'Se connecter' }))

    expect(
      await screen.findByText('Connexion impossible. Réessayez plus tard.'),
    ).toBeInTheDocument()
  })
})