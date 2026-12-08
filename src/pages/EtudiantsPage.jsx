import { useState } from 'react'
import { useEtudiants } from '../hooks/useEtudiants'
import { useFilieres } from '../hooks/useFilieres'
import ErrorMessage from '../components/ErrorMessage'
import Pagination from '../components/Pagination'

const TAILLE_PAGE = 5

export default function EtudiantsPage() {
  const [page, setPage] = useState(0)
  const [filiereCode, setFiliereCode] = useState('')

  const { data: filieres } = useFilieres()
  const { data, isPending, isError, error } = useEtudiants({
    page,
    size: TAILLE_PAGE,
    filiereCode: filiereCode || undefined,
  })

  function changerFiliere(code) {
    setFiliereCode(code)
    setPage(0) // retour à la première page quand le filtre change
  }

  if (isPending) return <p>Chargement des étudiants...</p>
  if (isError) return <ErrorMessage error={error} />

  return (
    <section>
      <h1>Étudiants</h1>

      <div className="barre">
        <select value={filiereCode} onChange={(e) => changerFiliere(e.target.value)}>
          <option value="">Toutes les filières</option>
          {filieres?.map((f) => (
            <option key={f.code} value={f.code}>
              {f.libelle}
            </option>
          ))}
        </select>
      </div>

      <table className="tableau-etudiants">
        <thead>
          <tr>
            <th>Matricule</th>
            <th>Nom</th>
            <th>Prénom</th>
            <th>Email</th>
            <th>Filière</th>
          </tr>
        </thead>
        <tbody>
          {data.content.map((etu) => (
            <tr key={etu.id}>
              <td>{etu.matricule}</td>
              <td>{etu.nom}</td>
              <td>{etu.prenom}</td>
              <td>{etu.email}</td>
              <td>{etu.filiereCode}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <Pagination
        page={data.page.number}
        totalPages={data.page.totalPages}
        onChanger={setPage}
      />
    </section>
  )
}