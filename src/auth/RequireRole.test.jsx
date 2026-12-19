import { screen } from '@testing-library/react'
import { Route, Routes } from 'react-router'
import { describe, expect, it } from 'vitest'
import { renderAvecFournisseurs } from '../test/utils'
import RequireRole from './RequireRole'

function Routage() {
  return (
    <Routes>
      <Route element={<RequireRole roles={['ADMIN']} />}>
        <Route path="/admin" element={<p>Zone admin</p>} />
      </Route>
      <Route path="/403" element={<p>Accès refusé</p>} />
    </Routes>
  )
}

describe('RequireRole', () => {
  it('laisse passer un administrateur', () => {
    renderAvecFournisseurs(<Routage />, { roles: ['ADMIN'], route: '/admin' })
    expect(screen.getByText('Zone admin')).toBeInTheDocument()
  })

  it('redirige un étudiant vers /403', () => {
    renderAvecFournisseurs(<Routage />, { roles: ['ETUDIANT'], route: '/admin' })
    expect(screen.getByText('Accès refusé')).toBeInTheDocument()
  })
})