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

Les messages partent vers `kaelmic13@gmail.com` via une **fonction serverless du
projet** : [`api/contact.js`](api/contact.js). L'email est envoyé côté serveur,
donc aucun contrôle de CORS, de `Referer` ou d'activation par domaine ne peut
bloquer la livraison.

### Livraison

La livraison est **active sans configuration** : le relais passe par
[Web3Forms](https://web3forms.com) vers `kaelmic13@gmail.com`, avec la clé
d'accès inscrite dans `api/contact.js` (`DEFAULT_WEB3FORMS_KEY`).

Cette clé est **publique par nature** : l'intégration officielle de Web3Forms la
place dans le bundle du navigateur, donc elle est de toute façon lisible par
n'importe quel visiteur du site déployé. Elle n'autorise qu'une chose — poster
vers ce formulaire précis, dont l'adresse de destination est fixée côté
Web3Forms et ne peut pas être modifiée avec la clé seule.

### Variables d'environnement optionnelles

Dans **Vercel → Settings → Environment Variables** :

| Variable | Effet |
| --- | --- |
| `WEB3FORMS_KEY` | Remplace la clé par défaut. C'est la façon de **changer de clé sans toucher au code**, par exemple si l'actuelle reçoit du spam. |
| `RESEND_API_KEY` | Active [Resend](https://resend.com), **essayé en premier**, Web3Forms devenant le secours automatique. Journal de livraison et 3 000 emails/mois gratuits. |
| `RESEND_FROM` | Expéditeur personnalisé pour Resend. Par défaut `onboarding@resend.dev`, qui ne demande aucune vérification de domaine. |

Après tout ajout ou modification, **redéployer** (Vercel → Deployments →
Redeploy) : une fonction serverless ne lit ses variables qu'au déploiement.

### Si la livraison échoue

Le relais répond `502` avec `{ "code": "relay_failed" }`. Le front-end bascule
alors sur FormSubmit, puis, si celui-ci échoue aussi, affiche un panneau
d'erreur avec les liens WhatsApp et `mailto:` — qui fonctionnent toujours. Le
formulaire n'affiche **jamais** un succès qui n'a pas eu lieu.

> **Note sur FormSubmit :** son activation est liée au **domaine émetteur**. Un
> formulaire activé depuis `localhost` n'est pas activé pour `*.vercel.app`, ce
> qui explique pourquoi l'envoi fonctionnait en local mais pas en production.
> C'est la raison du passage à une fonction serverless.

### Anti-spam

Le formulaire contient un champ leurre `website`, invisible pour un humain. Si
sa valeur arrive remplie, `api/contact.js` répond `200` et jette le message.

### Changer complètement de service

Définir `VITE_CONTACT_ENDPOINT` dans Vercel : le front-end poste alors
uniquement vers cette URL et ignore la fonction serverless.

### Tester en local

`vite dev` ne sert pas le dossier `api/`. Pour exécuter la fonction en local :

```bash
npx vercel dev
```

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
