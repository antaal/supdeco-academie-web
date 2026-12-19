import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import Pagination from './Pagination'

describe('Pagination', () => {
  it('désactive « Précédent » sur la première page', () => {
    render(<Pagination page={1} totalPages={3} onChange={() => {}} />)
    expect(screen.getByRole('button', { name: 'Précédent' })).toBeDisabled()
    expect(screen.getByRole('button', { name: 'Suivant' })).toBeEnabled()
    expect(screen.getByText('Page 1 / 3')).toBeInTheDocument()
  })

  it('désactive « Suivant » sur la dernière page', () => {
    render(<Pagination page={3} totalPages={3} onChange={() => {}} />)
    expect(screen.getByRole('button', { name: 'Suivant' })).toBeDisabled()
  })

  it('demande la page suivante', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()
    render(<Pagination page={2} totalPages={3} onChange={onChange} />)
    await user.click(screen.getByRole('button', { name: 'Suivant' }))
    expect(onChange).toHaveBeenCalledWith(3)
  })
})