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

**À faire une seule fois — sinon aucun message n'est livré :** FormSubmit envoie
un email « Activate Form » à `kaelmic13@gmail.com` dès la première soumission.
Tant que ce lien n'est pas cliqué, l'API répond `success: "false"` et le message
est jeté. Le formulaire détecte ce cas et affiche « Formulaire en attente
d'activation » avec les liens WhatsApp et email en secours.

Si l'email d'activation n'arrive pas, regarder dans **Spam** et dans l'onglet
**Promotions** de Gmail : il vient de `no-reply@formsubmit.co`.

Une fois activé, FormSubmit fournit aussi un endpoint à jeton aléatoire
(`https://formsubmit.co/ajax/<token>`). Le mettre dans `VITE_CONTACT_ENDPOINT`
évite d'exposer l'adresse email dans le bundle JavaScript.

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
