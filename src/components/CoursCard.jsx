/**
 * @typedef {import('../contrat').Cours} Cours
 * @param {{ cours: Cours, onChoisir: (c: Cours) => void }} props
 */
export default function CoursCard({ cours, onChoisir }) {
  return (
    <article className="carte">
      <h3>
        {cours.code} – {cours.intitule}
      </h3>
      <p>{cours.credits} crédits</p>
      <button onClick={() => onChoisir(cours)}>Voir le détail</button>
    </article>
  )
}