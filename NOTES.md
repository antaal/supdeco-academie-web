# Notes – Chapitre 7 : observer le cache de TanStack Query

## Pagination (page 1 → 2 → 1)
- Page 1 → 1 requête réseau (`etudiants?page=0&size=5`)
- Suivant (page 2) → 1 nouvelle requête (`etudiants?page=1&size=5`)
- Précédent (retour page 1) → **aucune requête** : la page 1 était encore dans le cache
  (moins de 30 s), donc TanStack Query l'a resservie instantanément sans rappeler l'API.

## Bascule Cours ↔ Étudiants (staleTime = 30 s)
- Retour sur Cours en moins de 30 s → **aucune requête** : donnée encore fraîche, cache utilisé.
- Retour sur Cours après plus de 30 s → **une nouvelle requête** `cours` apparaît :
  la donnée était périmée (staleTime dépassé), TanStack Query recharge.

## Conclusion
Le cache évite les appels réseau inutiles tant que la donnée est "fraîche" (< staleTime).
Une fois périmée, elle est rechargée automatiquement à la prochaine utilisation,
sans qu'on ait à écrire cette logique soi-même.