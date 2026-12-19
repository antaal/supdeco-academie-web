import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { ApiError } from '../api/client'
import CoursPage from './CoursPage'

const aRole = vi.fn()
vi.mock('../auth/useAuth', () => ({
  useAuth: () => ({ aRole }),
}))

const useCoursMock = vi.fn()
vi.mock('../hooks/useCours', () => ({
  useCours: () => useCoursMock(),
}))

const creer = { mutateAsync: vi.fn() }
const modifier = { mutateAsync: vi.fn() }
const supprimer = { mutate: vi.fn(), isError: false, error: null }
vi.mock('../hooks/useCoursMutations', () => ({
  useCreerCours: () => creer,
  useModifierCours: () => modifier,
  useSupprimerCours: () => supprimer,
}))

const COURS = [
  { id: 1, code: 'GL101', intitule: 'Algorithmique', credits: 5 },
  { id: 2, code: 'GL102', intitule: 'Spring Boot', credits: 4 },
]

describe('CoursPage', () => {
  beforeEach(() => {
    aRole.mockReturnValue(false)
    creer.mutateAsync.mockReset().mockResolvedValue(undefined)
    modifier.mutateAsync.mockReset().mockResolvedValue(undefined)
    supprimer.mutate.mockReset()
    supprimer.isError = false
    supprimer.error = null
  })

  it('affiche le chargement', () => {
    useCoursMock.mockReturnValue({ isPending: true, isError: false, data: undefined })
    render(<CoursPage />)
    expect(screen.getByText('Chargement des cours…')).toBeInTheDocument()
  })

  it("affiche l'erreur en cas d'échec", () => {
    useCoursMock.mockReturnValue({
      isPending: false,
      isError: true,
      error: new ApiError(500, {}),
      data: undefined,
    })
    render(<CoursPage />)
    expect(
      screen.getByText('Le serveur a rencontré un problème. Réessayez plus tard.'),
    ).toBeInTheDocument()
  })

  it('affiche la liste et filtre par recherche', async () => {
    const user = userEvent.setup()
    useCoursMock.mockReturnValue({ isPending: false, isError: false, data: COURS })
    render(<CoursPage />)

    expect(screen.getByText('2 cours affichés')).toBeInTheDocument()
    expect(screen.getByText('GL101 – Algorithmique')).toBeInTheDocument()

    await user.type(screen.getByPlaceholderText('Rechercher un cours'), 'spring')

    expect(screen.getByText('1 cours affichés')).toBeInTheDocument()
    expect(screen.queryByText('GL101 – Algorithmique')).not.toBeInTheDocument()
  })

  it("ne propose pas « Nouveau cours » à un non-administrateur", () => {
    useCoursMock.mockReturnValue({ isPending: false, isError: false, data: COURS })
    render(<CoursPage />)
    expect(screen.queryByText('Nouveau cours')).not.toBeInTheDocument()
  })

  it('permet à un administrateur de créer un cours', async () => {
    const user = userEvent.setup()
    aRole.mockReturnValue(true)
    useCoursMock.mockReturnValue({ isPending: false, isError: false, data: COURS })
    render(<CoursPage />)

    await user.click(screen.getByRole('button', { name: 'Nouveau cours' }))
    await user.type(screen.getByLabelText('Code'), 'GL103')
    await user.type(screen.getByLabelText('Intitulé'), 'Tests et qualité')
    await user.click(screen.getByRole('button', { name: /enregistrer/i }))

    expect(creer.mutateAsync).toHaveBeenCalledWith({
      code: 'GL103',
      intitule: 'Tests et qualité',
      credits: 4,
    })
  })

  it('demande confirmation puis supprime un cours', async () => {
    const user = userEvent.setup()
    aRole.mockReturnValue(true)
    useCoursMock.mockReturnValue({ isPending: false, isError: false, data: COURS })
    vi.spyOn(window, 'confirm').mockReturnValue(true)
    render(<CoursPage />)

    const carte = screen.getByText('GL101 – Algorithmique').closest('article')
    await user.click(within(carte).getByRole('button', { name: 'Supprimer' }))

    expect(window.confirm).toHaveBeenCalledWith('Supprimer le cours GL101 ?')
    expect(supprimer.mutate).toHaveBeenCalledWith(1)
  })
})