import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { afficherErreurServeur } from '../api/erreurs'
import { useCours } from '../hooks/useCours'
import { inscriptionSchema } from '../schemas/inscription'
import Champ from './Champ'

export default function InscriptionForm({ onSoumettre }) {
  const { data: cours = [] } = useCours()
  const {
    register,
    handleSubmit,
    setError,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(inscriptionSchema),
    defaultValues: { annee: '2025-2026' },
  })

  async function soumettre(valeurs) {
    try {
      await onSoumettre(valeurs)
      reset({ annee: valeurs.annee }) // 409 : « déjà inscrit »
    } catch (e) {
      afficherErreurServeur(e, setError)
    }
  }

  return (
    <form onSubmit={handleSubmit(soumettre)} noValidate>
      <h4>Inscrire à un cours</h4>
      <Champ id="coursId" label="Cours" erreur={errors.coursId}>
        <select id="coursId" {...register('coursId', { valueAsNumber: true })}>
          <option value="">Choisir…</option>
          {cours.map((c) => (
            <option key={c.id} value={c.id}>
              {c.code} – {c.intitule}
            </option>
          ))}
        </select>
      </Champ>
      <Champ id="annee" label="Année universitaire" erreur={errors.annee}>
        <input id="annee" {...register('annee')} />
      </Champ>
      {errors.root?.serveur && (
        <p role="alert" className="erreur">
          {errors.root.serveur.message}
        </p>
      )}
      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Inscription…' : 'Inscrire'}
      </button>
    </form>
  )
}