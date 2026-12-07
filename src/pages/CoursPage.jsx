import { useEffect, useState } from 'react'
import CoursCard from '../components/CoursCard'

const COURS = [
  { id: 1, code: 'GL101', intitule: 'Algorithmique avancée', credits: 4 },
  { id: 2, code: 'GL102', intitule: 'Développement web avec Spring Boot', credits: 4 },
  { id: 3, code: 'GL103', intitule: 'Développement web avec React', credits: 4 },
  { id: 4, code: 'GL104', intitule: 'Bases de données avancées', credits: 3 },
]

export default function CoursPage() {
  const [recherche, setRecherche] = useState('')
  const [ordre, setOrdre] = useState('asc')
  const [choisi, setChoisi] = useState(null)

  const filtres = COURS.filter((c) =>
    c.intitule.toLowerCase().includes(recherche.toLowerCase()),
  )
  const visibles = [...filtres].sort((a, b) =>
    ordre === 'asc' ? a.code.localeCompare(b.code) : b.code.localeCompare(a.code),
  )

  useEffect(() => {
    document.title = `Cours (${visibles.length}) – Supdeco Académie`
  }, [visibles.length])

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