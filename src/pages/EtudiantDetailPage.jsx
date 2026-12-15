import { useParams } from 'react-router'

export default function EtudiantDetailPage() {
  const { id } = useParams()
  return (
    <section>
      <h2>Détail de l'étudiant {id}</h2>
      <p>(contenu à venir à l'étape 5)</p>
    </section>
  )
}