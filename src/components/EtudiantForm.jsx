import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { afficherErreurServeur } from '../api/erreurs'
import { useFilieres } from '../hooks/useFilieres'
import { etudiantSchema } from '../schemas/etudiant'
import Champ from './Champ'

export default function EtudiantForm({ onSoumettre, onAnnuler }) {
  const { data: filieres = [] } = useFilieres()
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(etudiantSchema),
    defaultValues: { matricule: '', nom: '', prenom: '', email: '', dateNaissance: '' },
  })

  async function soumettre(valeurs) {
    try {
      // la date vide est omise plutôt qu'envoyée comme chaîne vide
      await onSoumettre({
        ...valeurs,
        dateNaissance: valeurs.dateNaissance || undefined,
      })
    } catch (e) {
      afficherErreurServeur(e, setError)
    }
  }

  return (
    <form onSubmit={handleSubmit(soumettre)} noValidate>
      <Champ id="matricule" label="Matricule" erreur={errors.matricule}>
        <input id="matricule" {...register('matricule')} />
      </Champ>
      <Champ id="nom" label="Nom" erreur={errors.nom}>
        <input id="nom" {...register('nom')} />
      </Champ>
      <Champ id="prenom" label="Prénom" erreur={errors.prenom}>
        <input id="prenom" {...register('prenom')} />
      </Champ>
      <Champ id="email" label="E-mail" erreur={errors.email}>
        <input id="email" type="email" {...register('email')} />
      </Champ>
      <Champ id="dateNaissance" label="Date de naissance" erreur={errors.dateNaissance}>
        <input id="dateNaissance" type="date" {...register('dateNaissance')} />
      </Champ>
      <Champ id="filiere" label="Filière" erreur={errors.filiereId}>
        <select id="filiere" {...register('filiereId', { valueAsNumber: true })}>
          <option value="">Choisir…</option>
          {filieres.map((f) => (
            <option key={f.id} value={f.id}>
              {f.libelle}
            </option>
          ))}
        </select>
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