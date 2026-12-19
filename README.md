# Supdeco Académie — Application Web (Frontend)

Application web React consommant l'API Spring Boot `academie-api`, développée dans le cadre du cours **Développement Web Full-Stack** (M1 Génie Logiciel / MIAGE — Supdeco Dakar).

Elle permet à un étudiant de consulter ses cours et son relevé de notes, à un enseignant de gérer les étudiants et les notes, et à un administrateur de gérer l'ensemble des cours et des étudiants.

## Prérequis

- Node.js 22 LTS (ou supérieur)
- npm
- L'API `academie-api` doit être démarrée (nativement ou en conteneur) et accessible
- Docker Desktop (optionnel, pour la conteneurisation)

## Installation et lancement (mode développement)

```bash
npm install
npm run dev
```

L'application est accessible sur `http://localhost:5173`.

Créer un fichier `.env.local` (non versionné) si besoin de surcharger l'URL de l'API :
```
VITE_API_URL=http://localhost:8080
```

## Lancement avec Docker

```bash
docker compose up --build
```

L'application est accessible sur `http://localhost:8081`. Le conteneur (nginx) sert les fichiers statiques buildés et proxy les requêtes `/api/` vers l'API Spring Boot, qui doit tourner sur la machine hôte (`host.docker.internal:8080`).

## Comptes de démonstration

| Rôle | Identifiant | Mot de passe |
|------|-------------|--------------|
| ADMIN | admin|Admin#2026|
| ENSEIGNANT | prof.ndiaye | Prof#2026 |
| ETUDIANT | GL-2026-001 | Etu#2026|

## Tests

```bash
npm run lint       # analyse statique (oxlint)
npm run test:run   # tests unitaires et de composants (Vitest + Testing Library)
npm run build      # build de production (Vite)
```

58 tests couvrent : les composants, les pages (dont l'authentification), les schémas de validation (Zod) et le client API.

## Intégration continue

Un workflow GitHub Actions (`.github/workflows/ci.yml`) exécute automatiquement le lint, les tests et le build à chaque push et pull request sur `main`.

## Structure du projet

```
src/
├── api/          # client HTTP vers l'API
├── auth/         # contexte d'authentification, JWT, garde de rôle
├── components/   # composants réutilisables
├── pages/        # pages de l'application (Login, Cours, Étudiants, Relevé...)
├── schemas/      # schémas de validation Zod
└── test/         # configuration des tests
```

## Déploiement Docker — détails techniques

- `Dockerfile` : build multi-stage (Node pour builder l'app, nginx pour la servir)
- `nginx.conf` : sert les fichiers statiques, proxy `/api/` vers le backend, et gère le fallback SPA (`try_files`) pour le routage côté client
- `docker-compose.yml` : expose le service `web` sur le port 8081

## Auteur

Anta Mbaye Gueye — M1 Génie Logiciel / MIAGE, Supdeco Dakar
