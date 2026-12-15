import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { afficherErreurServeur } from '../api/erreurs'
import { noteSchema } from '../schemas/inscription'

export default function NoteForm({ onSoumettre }) {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(noteSchema) })

  async function soumettre(valeurs) {
    try {
      await onSoumettre(valeurs.note)
    } catch (e) {
      afficherErreurServeur(e, setError)
    }
  }

  return (
    <form onSubmit={handleSubmit(soumettre)} noValidate className="barre">
      <input
        aria-label="Note sur 20"
        type="number"
        step="0.25"
        style={{ width: '6rem' }}
        {...register('note', { valueAsNumber: true })}
      />
      <button type="submit" disabled={isSubmitting}>
        OK
      </button>
      {(errors.note || errors.root?.serveur) && (
        <span role="alert" className="msg" style={{ color: '#b3261e' }}>
          {errors.note?.message ?? errors.root.serveur.message}
        </span>
      )}
    </form>
  )
}