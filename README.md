# Le Bon Palais — Site vitrine

Site vitrine de **Le Bon Palais**, charcuterie halal artisanale (Maroc). Application web monopage (SPA) présentant les produits, le savoir-faire, la grille tarifaire et les informations de contact.

🌐 **En production :** https://lebonpalais.com

---

## Stack technique

| Outil | Rôle |
|------|------|
| [React 19](https://react.dev) | Bibliothèque UI |
| [Vite 7](https://vitejs.dev) | Build & serveur de développement |
| [React Router 7](https://reactrouter.com) | Routage (SPA) |
| [Tailwind CSS 3](https://tailwindcss.com) | Styles |
| [Framer Motion](https://www.framer.com/motion/) | Animations |
| [Cloudflare Pages](https://pages.cloudflare.com) | Hébergement (gratuit) |

---

## Prérequis

- **Node.js 20+** et **npm**

## Installation

```bash
npm install
```

## Développement

```bash
npm run dev        # serveur local (http://localhost:5173)
```

## Build de production

```bash
npm run build      # génère le dossier dist/
npm run preview    # prévisualise le build localement
```

## Autres scripts

```bash
npm run lint             # ESLint
npm run optimize:media   # génère les variantes .avif/.webp des images de public/images
```

---

## Structure du projet

```
.
├── index.html                # Point d'entrée + balises SEO (title, meta, Open Graph)
├── public/                   # Fichiers statiques servis tels quels
│   ├── images/               # Images produits (.png + variantes .avif/.webp générées)
│   ├── videos/               # Vidéos produits (.mp4)
│   ├── robots.txt            # SEO
│   ├── sitemap.xml           # SEO — plan du site
│   └── _redirects            # Fallback SPA pour Cloudflare Pages (/* -> /index.html)
├── src/
│   ├── main.jsx              # Bootstrap React
│   ├── App.jsx               # Définition des routes
│   ├── pages/                # Une page par route (produits, à-propos, contact, FAQ…)
│   ├── components/           # Composants réutilisables (Header, Footer, Timeline…)
│   ├── data/                 # Données du site (coordonnées, contenu catalogue)
│   ├── hooks/                # Hooks React (ex. traductions)
│   └── assets/               # Images importées dans le code (logo…)
├── scripts/
│   └── optimize-public-assets.mjs   # Génère les .avif/.webp à partir des .png
├── tailwind.config.js
├── vite.config.js
└── postcss.config.js
```

### Images optimisées

Les images de `public/images` sont référencées en `.png` dans le code via le composant
[`OptimizedImage`](src/components/OptimizedImage.jsx), qui sert automatiquement les
variantes `.avif` puis `.webp` (plus légères) avec repli sur le `.png`.
Après avoir ajouté une nouvelle image `.png`, lancer `npm run optimize:media`
pour générer ses variantes.

---

## Déploiement (Cloudflare Pages)

Le site est hébergé gratuitement sur **Cloudflare Pages**.

**Option recommandée — déploiement automatique via Git :**
connecter ce dépôt GitHub à Cloudflare Pages avec :
- **Build command :** `npm run build`
- **Output directory :** `dist`

Chaque `git push` sur `main` redéploie alors le site automatiquement.

**Option manuelle — via Wrangler :**

```bash
npm run build
npx wrangler pages deploy dist --project-name lebonpalais --branch main
```

> Le fichier `public/_redirects` (`/* /index.html 200`) est indispensable :
> il permet le routage côté client (rafraîchir une sous-page ne renvoie pas de 404).

---

## Contact & SEO

- **Nom de domaine :** `lebonpalais.com` (DNS gérés sur Cloudflare)
- **Email :** `contact@lebonpalais.com`
- **Référencement :** déclaré sur Google Search Console (`sitemap.xml` soumis)
