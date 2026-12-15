import { NavLink } from 'react-router'
import { useAuth } from '../auth/useAuth'

export default function Navbar() {
  const { utilisateur, aRole, seDeconnecter } = useAuth()
  return (
    <nav className="nav">
      <NavLink to="/" end>
        Accueil
      </NavLink>
      <NavLink to="/cours">Cours</NavLink>
      {aRole('ADMIN', 'ENSEIGNANT') && <NavLink to="/etudiants">Étudiants</NavLink>}
      <span className="espace" />
      <span className="qui">
        {utilisateur?.username} ({utilisateur?.roles.join(', ')})
      </span>
      <button className="secondaire" onClick={seDeconnecter}>
        Déconnexion
      </button>
    </nav>
  )
}