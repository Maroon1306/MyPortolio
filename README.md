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
cv/              générateur du CV PDF (HTML + CSS imprimés avec Chrome headless)
public/          portrait, icônes et les deux CV PDF téléchargeables
```

Tout le contenu visible vit dans `src/data/`. Pour ajouter un projet ou une
expérience, il suffit d'éditer `src/data/projects.js` ou `src/data/career.js` :
aucun composant n'a besoin d'être touché.

## Formulaire de contact

Les messages partent vers `kaelmic13@gmail.com` via [FormSubmit](https://formsubmit.co),
sans backend à héberger.

**À faire une seule fois :** envoyer un premier message depuis le formulaire en
ligne. FormSubmit répond par un email de confirmation à `kaelmic13@gmail.com` ;
une fois le lien cliqué, tous les messages suivants arrivent directement.

Pour changer de service (Formspree, fonction serverless, ...), définir la variable
d'environnement `VITE_CONTACT_ENDPOINT` dans les réglages du projet Vercel. Aucune
modification de code n'est nécessaire.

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
