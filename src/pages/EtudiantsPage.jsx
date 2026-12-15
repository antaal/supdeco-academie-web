import { useState } from 'react'
import ErrorMessage from '../components/ErrorMessage'
import EtudiantDetail from '../components/EtudiantDetail'
import EtudiantForm from '../components/EtudiantForm'
import Pagination from '../components/Pagination'
import { useEtudiants } from '../hooks/useEtudiants'
import { useCreerEtudiant } from '../hooks/useEtudiantMutations'
import { useFilieres } from '../hooks/useFilieres'

const TAILLE = 5

export default function EtudiantsPage() {
  const [page, setPage] = useState(1) // numérotation affichée : 1, 2, 3…
  const [filiereCode, setFiliereCode] = useState('')
  const [formulaireOuvert, setFormulaireOuvert] = useState(false)
  const [etudiantChoisi, setEtudiantChoisi] = useState(null)

  const filieres = useFilieres()
  const creer = useCreerEtudiant()
  const { data, isPending, isError, error, isFetching } = useEtudiants({
    page: page - 1, // l'API commence à 0
    size: TAILLE,
    filiereCode: filiereCode || undefined,
  })

  function changerFiliere(code) {
    setFiliereCode(code)
    setPage(1) // un nouveau filtre ramène toujours à la première page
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
                    <button className="secondaire" onClick={() => setEtudiantChoisi(e)}>
                      Détail
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <Pagination page={page} totalPages={data.page.totalPages} onChange={setPage} />
        </>
      )}

      {etudiantChoisi && (
        <EtudiantDetail
          etudiant={etudiantChoisi}
          onFermer={() => setEtudiantChoisi(null)}
        />
      )}
    </section>
  )
}