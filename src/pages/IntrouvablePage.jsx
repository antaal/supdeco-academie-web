import { Link } from 'react-router'

export default function IntrouvablePage() {
  return (
    <section style={{ padding: '2rem' }}>
      <h2>Page introuvable</h2>
      <p>L'adresse demandée n'existe pas.</p>
      <Link to="/">Retour à l'accueil</Link>
    </section>
  )
}