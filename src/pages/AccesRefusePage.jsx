import { Link } from 'react-router'

export default function AccesRefusePage() {
  return (
    <section>
      <h2>Accès refusé</h2>
      <p>Votre rôle ne vous permet pas d'ouvrir cette page.</p>
      <Link to="/">Retour à l'accueil</Link>
    </section>
  )
}