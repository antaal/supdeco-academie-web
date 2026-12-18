/**
 * @typedef {import('../contrat').Cours} Cours
 * @param {{ cours: Cours, onChoisir: (c: Cours) => void, onModifier: () => void, onSupprimer: () => void, peutEcrire: boolean }} props
 */
export default function CoursCard({ cours, onChoisir, onModifier, onSupprimer, peutEcrire }) {
  return (
    <article className="carte">
      <h3>
        {cours.code} – {cours.intitule}
      </h3>
      <p>{cours.credits} crédits</p>
      <div className="barre">
        <button onClick={() => onChoisir(cours)}>Voir le détail</button>
        {peutEcrire && (
          <>
            <button className="secondaire" onClick={onModifier}>
              Modifier
            </button>
            <button className="danger" onClick={onSupprimer}>
              Supprimer
            </button>
          </>
        )}
      </div>
    </article>
  )
}