import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import EtudiantsPage from './EtudiantsPage'

const useEtudiantsMock = vi.fn()
vi.mock('../hooks/useEtudiants', () => ({
  useEtudiants: (...args) => useEtudiantsMock(...args),
}))

const creer = { mutateAsync: vi.fn() }
vi.mock('../hooks/useEtudiantMutations', () => ({
  useCreerEtudiant: () => creer,
}))

const FILIERES = [
  { id: 1, code: 'GL', libelle: 'Génie Logiciel' },
  { id: 2, code: 'MIAGE', libelle: 'MIAGE' },
]
vi.mock('../hooks/useFilieres', () => ({
  useFilieres: () => ({ data: FILIERES }),
}))

const ETUDIANTS = {
  content: [
    {
      id: 1,
      matricule: 'GL-2026-001',
      nom: 'Diallo',
      prenom: 'Moussa',
      email: 'm@d.sn',
      filiereCode: 'GL',
    },
  ],
  page: { totalPages: 3 },
}

function afficher(route = '/etudiants') {
  return render(
    <MemoryRouter initialEntries={[route]}>
      <Routes>
        <Route path="/etudiants" element={<EtudiantsPage />} />
      </Routes>
    </MemoryRouter>,
  )
}

describe('EtudiantsPage', () => {
  beforeEach(() => {
    creer.mutateAsync.mockReset().mockResolvedValue(undefined)
  })

  it('affiche le chargement', () => {
    useEtudiantsMock.mockReturnValue({
      isPending: true,
      isError: false,
      data: undefined,
      isFetching: false,
    })
    afficher()
    expect(screen.getByText('Chargement des étudiants…')).toBeInTheDocument()
  })

  it('affiche la liste paginée', () => {
    useEtudiantsMock.mockReturnValue({
      isPending: false,
      isError: false,
      data: ETUDIANTS,
      isFetching: false,
    })
    afficher()
    expect(screen.getByText('Diallo')).toBeInTheDocument()
    expect(screen.getByText('Moussa')).toBeInTheDocument()
    expect(screen.getByText('Page 1 / 3')).toBeInTheDocument()
  })

  it('va à la page suivante', async () => {
    const user = userEvent.setup()
    useEtudiantsMock.mockReturnValue({
      isPending: false,
      isError: false,
      data: ETUDIANTS,
      isFetching: false,
    })
    afficher()

    await user.click(screen.getByRole('button', { name: 'Suivant' }))

    expect(screen.getByText('Page 2 / 3')).toBeInTheDocument()
  })

  it('crée un étudiant via le formulaire', async () => {
    const user = userEvent.setup()
    useEtudiantsMock.mockReturnValue({
      isPending: false,
      isError: false,
      data: ETUDIANTS,
      isFetching: false,
    })
    afficher()

    await user.click(screen.getByRole('button', { name: 'Nouvel étudiant' }))
    await user.type(screen.getByLabelText('Matricule'), 'GL-2026-010')
    await user.type(screen.getByLabelText('Nom'), 'Ndiaye')
    await user.type(screen.getByLabelText('Prénom'), 'Fatou')
    await user.type(screen.getByLabelText('E-mail'), 'f.ndiaye@supdeco.sn')
    await user.selectOptions(screen.getByLabelText('Filière'), 'Génie Logiciel')
    await user.click(screen.getByRole('button', { name: /enregistrer/i }))

    expect(creer.mutateAsync).toHaveBeenCalledWith({
      matricule: 'GL-2026-010',
      nom: 'Ndiaye',
      prenom: 'Fatou',
      email: 'f.ndiaye@supdeco.sn',
      dateNaissance: undefined,
      filiereId: 1,
    })
  })
})