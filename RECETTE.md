# Recette — Supdeco Académie

**Date :**
**Testeur (binôme) :** _(personne n'ayant pas écrit le code)_
**Environnement testé :** ☐ `npm run dev` (localhost:5173) ☐ Conteneur Docker (localhost:8081)
**Commit/tag testé :**

---

## 1. Parcours nominal

| # | Scénario | Résultat attendu | OK/KO | Remarques |
|---|----------|-------------------|-------|-----------|
| 1.1 | Se connecter avec un compte ETUDIANT valide | Connexion réussie, redirection vers la page d'accueil | | |
| 1.2 | Consulter la liste des cours | La liste des cours s'affiche (ex. GL101, GL102, GL302) | | |
| 1.3 | Rechercher un cours par mot-clé | La liste se filtre correctement | | |
| 1.4 | Trier les cours par code | L'ordre des cours change en conséquence | | |
| 1.5 | Voir le détail d'un cours | La page de détail s'affiche avec les bonnes informations | | |
| 1.6 | Se déconnecter | Retour à la page de connexion, session terminée | | |
| 1.7 | Rafraîchir une page profonde (ex. `/cours`) | La page se recharge correctement (pas de 404) | | |

## 2. Droits d'accès (par rôle)

| # | Scénario | Résultat attendu | OK/KO | Remarques |
|---|----------|-------------------|-------|-----------|
| 2.1 | ETUDIANT tente d'accéder à une fonctionnalité réservée ADMIN/ENSEIGNANT | Accès refusé (redirection ou message d'erreur) | | |
| 2.2 | ENSEIGNANT accède aux fonctionnalités qui lui sont propres | Accès autorisé | | |
| 2.3 | ADMIN accède à l'ensemble des fonctionnalités | Accès autorisé | | |
| 2.4 | Utilisateur non connecté tente d'accéder à une page protégée | Redirection vers la page de connexion | | |

## 3. Erreurs métier

| # | Scénario | Résultat attendu | OK/KO | Remarques |
|---|----------|-------------------|-------|-----------|
| 3.1 | Connexion avec un mauvais mot de passe | Message d'erreur clair (ex. identifiants invalides), pas de connexion | | |
| 3.2 | Connexion avec un identifiant inexistant | Message d'erreur clair | | |
| 3.3 | Recherche d'un cours inexistant | Liste vide, pas d'erreur technique affichée | | |
| 3.4 | Soumission d'un formulaire avec un champ obligatoire vide | Message de validation affiché, pas d'appel API envoyé | | |

## 4. Robustesse

| # | Scénario | Résultat attendu | OK/KO | Remarques |
|---|----------|-------------------|-------|-----------|
| 4.1 | Couper temporairement le backend puis effectuer une action | Message d'erreur générique affiché, l'appli ne plante pas | | |
| 4.2 | Naviguer rapidement entre plusieurs pages (clics successifs) | Pas de comportement incohérent ni de crash | | |
| 4.3 | Recharger la page après expiration du token (session longue) | Redirection propre vers la connexion | | |
| 4.4 | Tester sur une résolution d'écran réduite (mobile) | L'interface reste utilisable | | |

## 5. Sécurité

| # | Scénario | Résultat attendu | OK/KO | Remarques |
|---|----------|-------------------|-------|-----------|
| 5.1 | Appeler directement une route API protégée sans token (ex. via Postman/curl) | Réponse 401/403, pas de données renvoyées | | |
| 5.2 | Appeler une route réservée ADMIN avec un token ETUDIANT | Réponse 403 | | |
| 5.3 | Vérifier qu'aucun mot de passe en clair n'apparaît dans les réponses API | Confirmé | | |
| 5.4 | Tentative d'injection dans un champ de recherche (ex. `' OR '1'='1`) | Aucune donnée anormale retournée, pas d'erreur serveur | | |

---

## Synthèse des anomalies détectées

| # | Anomalie | Gravité | Correction apportée |
|---|----------|---------|----------------------|
| | | | |

## Conclusion

_(Nombre de scénarios OK / total, verdict global sur la qualité de la livraison)_
