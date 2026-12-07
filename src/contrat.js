// Contrat JSON de l'API, décrit avec JSDoc.
// L'éditeur s'en sert pour l'autocomplétion ; rien n'est vérifié à l'exécution.

/**
 * @typedef {Object} Cours
 * @property {number} id
 * @property {string} code
 * @property {string} intitule
 * @property {number} credits
 */

/**
 * @typedef {Object} Filiere
 * @property {number} id
 * @property {string} code
 * @property {string} libelle
 */

/**
 * @typedef {Object} Etudiant
 * @property {number} id
 * @property {string} matricule
 * @property {string} nom
 * @property {string} prenom
 * @property {string} email
 * @property {string} dateNaissance format AAAA-MM-JJ
 * @property {number} filiereId
 * @property {string} filiereCode
 */

/**
 * @typedef {Object} Inscription
 * @property {number} id
 * @property {number} etudiantId
 * @property {string} coursCode
 * @property {string} anneeUniversitaire format AAAA-AAAA
 * @property {number|null} note null tant qu'elle n'est pas saisie
 */

/**
 * Page générique renvoyée par Spring Data (PagedModel) : la liste est dans
 * `content`, les compteurs dans `page`. La numérotation de `page.number`
 * commence à 0.
 * @template T
 * @typedef {Object} Page
 * @property {T[]} content
 * @property {{ size: number, number: number, totalElements: number,
 * totalPages: number }} page
 */

/**
 * Erreur de l'API (RFC 9457). `erreurs` n'existe que pour un 400 de validation.
 * @typedef {Object} ProblemDetail
 * @property {string} [type]
 * @property {string} title
 * @property {number} status
 * @property {string} [detail]
 * @property {Record<string, string>} [erreurs] nom du champ → message
 */

export {}