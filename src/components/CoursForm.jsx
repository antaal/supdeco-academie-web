import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { afficherErreurServeur } from '../api/erreurs'
import { coursSchema } from '../schemas/cours'
import Champ from './Champ'

export default function CoursForm({ valeursInitiales, onSoumettre, onAnnuler }) {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(coursSchema),
    defaultValues: valeursInitiales ?? { code: '', intitule: '', credits: 4 },
  })

  async function soumettre(valeurs) {
    try {
      await onSoumettre(valeurs)
    } catch (e) {
      afficherErreurServeur(e, setError)
    }
  }

  return (
    <form onSubmit={handleSubmit(soumettre)} noValidate>
      <Champ id="code" label="Code" erreur={errors.code}>
        <input id="code" {...register('code')} />
      </Champ>
      <Champ id="intitule" label="Intitulé" erreur={errors.intitule}>
        <input id="intitule" {...register('intitule')} />
      </Champ>
      <Champ id="credits" label="Crédits" erreur={errors.credits}>
        <input
          id="credits"
          type="number"
          {...register('credits', { valueAsNumber: true })}
        />
      </Champ>
      {errors.root?.serveur && (
        <p role="alert" className="erreur">
          {errors.root.serveur.message}
        </p>
      )}
      <div className="barre">
        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Enregistrement…' : 'Enregistrer'}
        </button>
        <button type="button" className="secondaire" onClick={onAnnuler}>
          Annuler
        </button>
      </div>
    </form>
  )
}