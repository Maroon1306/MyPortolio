# Portfolio — Michaël Fanasina

Portfolio bilingue (FR / EN) d'un développeur Full Stack, construit avec **React 18**,
**Vite**, **Tailwind CSS** et **Framer Motion**, déployé en continu sur **Vercel**.

## Démarrer

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # build de production dans dist/
npm run preview    # prévisualiser le build
```

## Structure

```
src/
  data/          contenu éditorial : profil, projets, parcours, expertise, textes d'interface
  context/       thème (clair / sombre) et langue (FR / EN)
  components/    sections de la page et composants d'animation réutilisables
  lib/           envoi du formulaire de contact
api/             fonctions serverless Vercel (relais email du formulaire)
cv/              générateur du CV PDF (HTML + CSS imprimés avec Chrome headless)
public/          portrait, icônes et les deux CV PDF téléchargeables
```

Tout le contenu visible vit dans `src/data/`. Pour ajouter un projet ou une
expérience, il suffit d'éditer `src/data/projects.js` ou `src/data/career.js` :
aucun composant n'a besoin d'être touché.

## Formulaire de contact

Les messages partent vers `kaelmic13@gmail.com`. Deux chemins, essayés dans cet
ordre par [`src/lib/contact.js`](src/lib/contact.js).

### 1. Web3Forms, appelé depuis le navigateur — actif, sans configuration

C'est le chemin qui fonctionne aujourd'hui. La clé d'accès est dans
`src/lib/contact.js` et **doit** être dans le bundle : Web3Forms refuse tout
appel venant d'un serveur sur le plan gratuit —

```
403  This method is not allowed. Use our API in client side or contact
     support with server IP address (Pro plan is required)
```

Cette clé est donc **publique par nature**, comme dans l'intégration officielle
de Web3Forms. Elle n'autorise qu'une chose : poster vers ce formulaire, dont
l'adresse de destination est fixée côté Web3Forms. Pour en changer sans toucher
au code, définir `VITE_WEB3FORMS_KEY` dans Vercel puis redéployer.

Contrairement à FormSubmit, Web3Forms **n'exige aucune activation par domaine** :
la même clé marche depuis `localhost` et depuis le site déployé.

> **Pourquoi FormSubmit a été retiré :** son activation est liée au **domaine
> émetteur**. Un formulaire activé depuis `localhost` ne l'est pas pour
> `*.vercel.app`. L'envoi semblait donc fonctionner en développement et
> échouait silencieusement en production.

### 2. `/api/contact` avec Resend — optionnel, prioritaire si activé

[`api/contact.js`](api/contact.js) est une fonction serverless Vercel qui envoie
l'email **côté serveur**. Elle est préférable car l'identifiant ne passe jamais
par le navigateur, mais elle ne s'active qu'avec une clé :

| Variable | Effet |
| --- | --- |
| `RESEND_API_KEY` | Active [Resend](https://resend.com) : 3 000 emails/mois gratuits, journal de livraison. L'expéditeur par défaut `onboarding@resend.dev` ne demande aucune vérification de domaine. |
| `RESEND_FROM` | Expéditeur personnalisé. |

Sans cette clé la fonction répond `503 { "code": "not_configured" }` et le
front-end bascule aussitôt sur Web3Forms. Après tout ajout de variable,
**redéployer** : une fonction serverless ne lit ses variables qu'au déploiement.

Web3Forms n'a volontairement **pas** d'implémentation serveur dans cette
fonction, pour la raison donnée plus haut.

### Si les deux chemins échouent

Le formulaire affiche un panneau d'erreur avec les liens WhatsApp et `mailto:`,
qui fonctionnent toujours. Il n'affiche **jamais** un succès qui n'a pas eu lieu.

### Anti-spam

Le formulaire contient un champ leurre `website`, invisible pour un humain.
Rempli, le message est jeté : côté client dans `sendContactMessage`, et côté
serveur dans `api/contact.js`.

### Tester en local

`vite dev` ne sert pas le dossier `api/`, donc le chemin 1 est utilisé — ce qui
correspond au comportement de production tant que `RESEND_API_KEY` est absente.
Pour exécuter la fonction serverless en local : `npx vercel dev`.

## CV téléchargeable

Les deux PDF servis par le site sont générés à partir de `cv/content.mjs` :

```bash
npm run cv
```

Le script écrit `public/CV-Michael-FANASINA-Developpeur-Full-Stack-FR.pdf` et
`public/CV-Michael-FANASINA-Full-Stack-Developer-EN.pdf` en imprimant une page HTML
avec Chrome en mode headless. Les polices sont embarquées dans `cv/fonts/`, donc le
rendu est identique sur toutes les machines. Si Chrome n'est pas à l'emplacement
habituel, définir `CHROME_PATH`.

Pour mettre le CV à jour : éditer `cv/content.mjs`, relancer `npm run cv`, commiter
les PDF régénérés.

## Déploiement

Un `git push` sur `main` déclenche le déploiement Vercel.
