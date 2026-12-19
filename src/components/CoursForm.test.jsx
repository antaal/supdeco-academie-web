import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { ApiError } from '../api/client'
import CoursForm from './CoursForm'

describe('CoursForm', () => {
  it("affiche les erreurs de validation sans appeler l'API", async () => {
    const user = userEvent.setup()
    const onSoumettre = vi.fn()
    render(<CoursForm onSoumettre={onSoumettre} onAnnuler={() => {}} />)

    await user.click(screen.getByRole('button', { name: /enregistrer/i }))

    expect(await screen.findByText('Le code est obligatoire')).toBeInTheDocument()
    expect(onSoumettre).not.toHaveBeenCalled()
  })

  it('soumet les valeurs saisies (crédits convertis en nombre)', async () => {
    const user = userEvent.setup()
    const onSoumettre = vi.fn().mockResolvedValue(undefined)
    render(<CoursForm onSoumettre={onSoumettre} onAnnuler={() => {}} />)

    await user.type(screen.getByLabelText('Code'), 'GL102')
    await user.type(screen.getByLabelText('Intitulé'), 'Spring Boot')
    await user.click(screen.getByRole('button', { name: /enregistrer/i }))

    await waitFor(() =>
      expect(onSoumettre).toHaveBeenCalledWith({
        code: 'GL102',
        intitule: 'Spring Boot',
        credits: 4,
      }),
    )
  })

  it("affiche l'erreur 409 de l'API dans le formulaire", async () => {
    const user = userEvent.setup()
    const onSoumettre = vi
      .fn()
      .mockRejectedValue(new ApiError(409, { detail: 'Code déjà utilisé' }))
    render(<CoursForm onSoumettre={onSoumettre} onAnnuler={() => {}} />)

    await user.type(screen.getByLabelText('Code'), 'GL102')
    await user.type(screen.getByLabelText('Intitulé'), 'Spring Boot')
    await user.click(screen.getByRole('button', { name: /enregistrer/i }))

    expect(await screen.findByText('Code déjà utilisé')).toBeInTheDocument()
  })
})