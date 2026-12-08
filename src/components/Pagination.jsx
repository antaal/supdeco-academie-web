export default function Pagination({ page, totalPages, onChanger }) {
  if (totalPages <= 1) return null

  return (
    <div className="pagination">
      <button disabled={page === 0} onClick={() => onChanger(page - 1)}>
        Précédent
      </button>
      <span>
        Page {page + 1} / {totalPages}
      </span>
      <button disabled={page >= totalPages - 1} onClick={() => onChanger(page + 1)}>
        Suivant
      </button>
    </div>
  )
}