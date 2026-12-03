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

### Activer la livraison : une seule variable d'environnement

Dans **Vercel → Settings → Environment Variables**, ajouter l'une des deux :

| Variable | Service | Mise en place |
| --- | --- | --- |
| `RESEND_API_KEY` | [Resend](https://resend.com) | Créer un compte, générer une clé API. L'expéditeur par défaut `onboarding@resend.dev` fonctionne sans vérifier de domaine. Optionnel : `RESEND_FROM` pour un expéditeur personnalisé. |
| `WEB3FORMS_KEY` | [Web3Forms](https://web3forms.com) | Saisir `kaelmic13@gmail.com` sur la page d'accueil : la clé d'accès arrive par email immédiatement, sans créer de compte. |

Après l'ajout, **redéployer** (Vercel → Deployments → Redeploy) pour que la
fonction voie la variable.

Si les deux sont définies, Resend est essayé en premier et Web3Forms sert de
secours automatique.

### Comportement sans clé

Sans aucune des deux variables, `/api/contact` répond `503` avec
`{ "code": "not_configured" }`. Le front-end bascule alors sur FormSubmit, puis,
si celui-ci échoue aussi, affiche un panneau d'erreur avec les liens WhatsApp et
`mailto:` — qui fonctionnent toujours.

> **Note sur FormSubmit :** son activation est liée au **domaine émetteur**. Un
> formulaire activé depuis `localhost` n'est pas activé pour
> `*.vercel.app`, ce qui explique pourquoi l'envoi fonctionnait en local mais
> pas en production. C'est la raison du passage à une fonction serverless.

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
