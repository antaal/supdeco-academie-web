export default function Navbar({ pageActive, onNaviguer }) {
  return (
    <nav className="nav">
      <button
        className={pageActive === 'cours' ? 'actif' : ''}
        onClick={() => onNaviguer('cours')}
      >
        Cours
      </button>
      <button
        className={pageActive === 'etudiants' ? 'actif' : ''}
        onClick={() => onNaviguer('etudiants')}
      >
        Étudiants
      </button>
    </nav>
  )
}