import { Link, useParams } from 'react-router'
import ErrorMessage from '../components/ErrorMessage'
import EtudiantDetail from '../components/EtudiantDetail'
import { useEtudiant } from '../hooks/useEtudiant'

export default function EtudiantDetailPage() {
  const { id } = useParams() // toujours une chaîne
  const etudiantId = Number(id)
  const { data, isPending, isError, error } = useEtudiant(etudiantId)

  if (!Number.isInteger(etudiantId) || etudiantId <= 0) {
    return <p className="erreur">Identifiant d'étudiant invalide.</p>
  }
  if (isPending) return <p>Chargement…</p>
  if (isError) return <ErrorMessage error={error} />

  return (
    <section>
      <p>
        <Link to="/etudiants">← Retour à la liste</Link>
      </p>
      <EtudiantDetail etudiant={data} />
    </section>
  )
}