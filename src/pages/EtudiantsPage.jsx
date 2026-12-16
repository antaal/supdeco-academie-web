import { Link, useSearchParams } from 'react-router'
import { useState } from 'react'
import ErrorMessage from '../components/ErrorMessage'
import EtudiantForm from '../components/EtudiantForm'
import Pagination from '../components/Pagination'
import { useEtudiants } from '../hooks/useEtudiants'
import { useCreerEtudiant } from '../hooks/useEtudiantMutations'
import { useFilieres } from '../hooks/useFilieres'

const TAILLE = 5

export default function EtudiantsPage() {
  // La page et le filtre vivent dans l'URL (?page=2&filiere=RS) : partage, rechargement
  const [params, setParams] = useSearchParams()
  const page = Math.max(Number(params.get('page')) || 1, 1)
  const filiereCode = params.get('filiere') ?? ''

  const [formulaireOuvert, setFormulaireOuvert] = useState(false)
  const filieres = useFilieres()
  const creer = useCreerEtudiant()
  const { data, isPending, isError, error, isFetching } = useEtudiants({
    page: page - 1,
    size: TAILLE,
    filiereCode: filiereCode || undefined,
  })

  function changerPage(p) {
    setParams((precedents) => {
      const suivants = new URLSearchParams(precedents)
      suivants.set('page', String(p))
      return suivants
    })
  }

  function changerFiliere(code) {
    const suivants = new URLSearchParams()
    if (code) suivants.set('filiere', code)
    setParams(suivants) // filtre changé : retour à la page 1 (paramètre page retiré)
  }

  return (
    <section>
      <h2>Étudiants</h2>
      <div className="barre">
        <select value={filiereCode} onChange={(e) => changerFiliere(e.target.value)}>
          <option value="">Toutes les filières</option>
          {(filieres.data ?? []).map((f) => (
            <option key={f.id} value={f.code}>
              {f.code} – {f.libelle}
            </option>
          ))}
        </select>
        <button onClick={() => setFormulaireOuvert(true)}>Nouvel étudiant</button>
        {isFetching && <span>Actualisation…</span>}
      </div>

      {formulaireOuvert && (
        <EtudiantForm
          onSoumettre={async (valeurs) => {
            await creer.mutateAsync(valeurs)
            setFormulaireOuvert(false)
          }}
          onAnnuler={() => setFormulaireOuvert(false)}
        />
      )}

      {isPending && <p>Chargement des étudiants…</p>}
      {isError && <ErrorMessage error={error} />}
      {data && (
        <>
          <table>
            <thead>
              <tr>
                <th>Matricule</th>
                <th>Nom</th>
                <th>Prénom</th>
                <th>Email</th>
                <th>Filière</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {data.content.map((e) => (
                <tr key={e.id}>
                  <td>{e.matricule}</td>
                  <td>{e.nom}</td>
                  <td>{e.prenom}</td>
                  <td>{e.email}</td>
                  <td>{e.filiereCode}</td>
                  <td>
                    <Link to={`/etudiants/${e.id}`}>Détail</Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <Pagination page={page} totalPages={data.page.totalPages} onChange={changerPage} />
        </>
      )}
    </section>
  )
}