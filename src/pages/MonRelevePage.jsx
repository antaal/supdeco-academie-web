import { useReleve } from '../hooks/useReleve'

export default function MonRelevePage() {
  const { data, isLoading, isError } = useReleve()

  if (isLoading) return <p>Chargement…</p>
  if (isError) return <p>Impossible de charger le relevé.</p>

  return (
    <div>
      <h1>Mon relevé de notes</h1>
      <p>
        {data.prenom} {data.nom} — {data.matricule}
      </p>

      <table>
        <thead>
          <tr>
            <th>Cours</th>
            <th>Intitulé</th>
            <th>Crédits</th>
            <th>Année</th>
            <th>Note</th>
          </tr>
        </thead>
        <tbody>
          {data.lignes.map((ligne) => (
            <tr key={`${ligne.coursCode}-${ligne.anneeUniversitaire}`}>
              <td>{ligne.coursCode}</td>
              <td>{ligne.intitule}</td>
              <td>{ligne.credits}</td>
              <td>{ligne.anneeUniversitaire}</td>
              <td>{ligne.note ?? '—'}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <p>
        <strong>Moyenne pondérée : </strong>
        {data.moyenne != null ? data.moyenne.toFixed(2) : 'non calculée'}
      </p>
    </div>
  )
}