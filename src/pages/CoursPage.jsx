import { useEffect, useState } from 'react'
import CoursCard from '../components/CoursCard'
import ErrorMessage from '../components/ErrorMessage'
import { useCours } from '../hooks/useCours'

export default function CoursPage() {
  const { data, isPending, isError, error } = useCours()
  const [recherche, setRecherche] = useState('')
  const [ordre, setOrdre] = useState('asc')
  const [choisi, setChoisi] = useState(null)

  const cours = data ?? []
  const filtres = cours.filter((c) =>
    c.intitule.toLowerCase().includes(recherche.toLowerCase()),
  )
  const visibles = [...filtres].sort((a, b) =>
    ordre === 'asc' ? a.code.localeCompare(b.code) : b.code.localeCompare(a.code),
  )

  useEffect(() => {
    document.title = `Cours (${visibles.length}) – Supdeco Académie`
  }, [visibles.length])

  if (isPending) return <p>Chargement des cours…</p>
  if (isError) return <ErrorMessage error={error} />

  return (
    <section>
      <h2>Cours</h2>
      <div className="barre">
        <input
          placeholder="Rechercher un cours"
          value={recherche}
          onChange={(e) => setRecherche(e.target.value)}
        />
        <button onClick={() => setOrdre(ordre === 'asc' ? 'desc' : 'asc')}>
          Trier par code ({ordre === 'asc' ? ' ↑' : ' ↓'})
        </button>
      </div>
      <p>{visibles.length} cours affichés</p>
      {visibles.length === 0 && <p>Aucun cours ne correspond.</p>}
      <div className="grille">
        {visibles.map((c) => (
          <CoursCard key={c.id} cours={c} onChoisir={setChoisi} />
        ))}
      </div>
      {choisi && (
        <p className="selection">
          Cours sélectionné : <strong>{choisi.intitule}</strong>
        </p>
      )}
    </section>
  )
}