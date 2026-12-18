import { useEffect, useState } from 'react'
import CoursCard from '../components/CoursCard'
import CoursForm from '../components/CoursForm'
import ErrorMessage from '../components/ErrorMessage'
import { useAuth } from '../auth/useAuth'
import { useCours } from '../hooks/useCours'
import {
  useCreerCours,
  useModifierCours,
  useSupprimerCours,
} from '../hooks/useCoursMutations'

export default function CoursPage() {
  const { aRole } = useAuth()
  const peutEcrire = aRole('ADMIN')

  const { data, isPending, isError, error } = useCours()
  const [recherche, setRecherche] = useState('')
  const [ordre, setOrdre] = useState('asc')
  const [choisi, setChoisi] = useState(null)
  const [edition, setEdition] = useState(null) // null = fermé ; 'nouveau' = création ; un objet cours = modification

  const creer = useCreerCours()
  const modifier = useModifierCours()
  const supprimer = useSupprimerCours()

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
        {peutEcrire && <button onClick={() => setEdition('nouveau')}>Nouveau cours</button>}
      </div>

      {peutEcrire && edition === 'nouveau' && (
        <CoursForm
          onSoumettre={async (valeurs) => {
            await creer.mutateAsync(valeurs)
            setEdition(null)
          }}
          onAnnuler={() => setEdition(null)}
        />
      )}
      {peutEcrire && edition && edition !== 'nouveau' && (
        <CoursForm
          valeursInitiales={{
            code: edition.code,
            intitule: edition.intitule,
            credits: edition.credits,
          }}
          onSoumettre={async (valeurs) => {
            await modifier.mutateAsync({ id: edition.id, ...valeurs })
            setEdition(null)
          }}
          onAnnuler={() => setEdition(null)}
        />
      )}

      <p>{visibles.length} cours affichés</p>
      {supprimer.isError && <ErrorMessage error={supprimer.error} />}
      {visibles.length === 0 && <p>Aucun cours ne correspond.</p>}
      <div className="grille">
        {visibles.map((c) => (
          <CoursCard
            key={c.id}
            cours={c}
            peutEcrire={peutEcrire}
            onChoisir={setChoisi}
            onModifier={() => setEdition(c)}
            onSupprimer={() => {
              if (window.confirm(`Supprimer le cours ${c.code} ?`))
                supprimer.mutate(c.id)
            }}
          />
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