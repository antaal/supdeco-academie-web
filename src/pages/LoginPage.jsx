import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { Navigate, useLocation, useNavigate } from 'react-router'
import { z } from 'zod'
import { ApiError } from '../api/client'
import { useAuth } from '../auth/useAuth'

const schema = z.object({
  username: z.string().trim().min(1, 'Identifiant obligatoire'),
  motDePasse: z.string().min(1, 'Mot de passe obligatoire'),
})

export default function LoginPage() {
  const { utilisateur, seConnecter } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const demandee = location.state?.from?.pathname
  const destination = demandee && demandee !== '/403' ? demandee : '/'

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(schema) })

  if (utilisateur) return <Navigate to={destination} replace />

  async function soumettre(v) {
    try {
      await seConnecter(v.username, v.motDePasse)
      navigate(destination, { replace: true })
    } catch (e) {
      const message =
        e instanceof ApiError && e.status === 401
          ? 'Identifiant ou mot de passe incorrect.'
          : 'Connexion impossible. Réessayez plus tard.'
      setError('root.serveur', { message })
    }
  }

  return (
    <form onSubmit={handleSubmit(soumettre)} className="login" noValidate>
      <h1>Supdeco Académie</h1>
      <div className="champ">
        <label htmlFor="username">Identifiant</label>
        <input id="username" autoComplete="username" {...register('username')} />
        {errors.username && (
          <p role="alert" className="msg">
            {errors.username.message}
          </p>
        )}
      </div>
      <div className="champ">
        <label htmlFor="mdp">Mot de passe</label>
        <input
          id="mdp"
          type="password"
          autoComplete="current-password"
          {...register('motDePasse')}
        />
        {errors.motDePasse && (
          <p role="alert" className="msg">
            {errors.motDePasse.message}
          </p>
        )}
      </div>
      {errors.root?.serveur && (
        <p role="alert" className="erreur">
          {errors.root.serveur.message}
        </p>
      )}
      <button type="submit" disabled={isSubmitting}>
        Se connecter
      </button>
    </form>
  )
}