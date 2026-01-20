# LE BON PALAIS - Landing Page Premium

## 🏆 Landing Page Niveau Awwwards

Une landing page premium pour LE BON PALAIS, première maison de charcuterie artisanale Halal au Maroc.

## ✨ Fonctionnalités

### 🎨 Design System Premium

- **Palette "Atelier marocain × Galerie parisienne"**
- **Typographies**: Playfair Display (titres), Inter (corps), Amiri (arabe)
- **Animations veloutées**: 800-1200ms, 60FPS, cubic-bezier
- **Micro-interactions**: Lueurs specular, glint Badge Halal

### 🌍 Multilingue Complet

- **4 langues**: Français, English, Español, العربية
- **Support RTL** pour l'arabe avec typographie adaptée
- **Traductions complètes** de tous les contenus

### 🎭 Animations Niveau Awwwards

- **Révélations zellige** avec clip-path géométriques
- **Scroll-telling** orchestré pour la frise temporelle
- **Parallaxe respirante** sur tous les éléments
- **Grain papier réactif** à la lumière au hover
- **Dorure à chaud virtuelle** sur les titres

### ♿ Accessibilité & Performance

- **WCAG AA** : Contrastes optimisés, focus states
- **Reduced motion** : Respect des préférences utilisateur
- **SEO-ready** : Structure sémantique, meta tags
- **60FPS** : Animations optimisées GPU

## 🚀 Installation & Lancement

```bash
# Installation des dépendances
npm install

# Lancement du serveur de développement
npm run dev

# Ouverture dans le navigateur
open http://localhost:5173
```

## 🏗️ Structure

```
src/
├── components/           # Composants React
│   ├── AnnouncementBar.jsx    # Barre d'annonce premium
│   ├── Header.jsx             # Header sticky multilingue
│   ├── HeroSection.jsx        # Hero avec reveal zellige
│   ├── Timeline.jsx           # Frise temporelle scroll-telling
│   ├── SavoirFaire.jsx        # Cartes savoir-faire interactives
│   ├── ValuesSection.jsx      # Grille joaillière des valeurs
│   ├── CTASection.jsx         # CTA croisée Pros/Gourmets
│   └── Footer.jsx             # Footer avec certifications
├── hooks/
│   └── useTranslation.jsx     # Système de traduction
├── App.jsx                    # Composant principal avec provider
├── index.css                  # Styles Tailwind + premium
└── main.jsx                   # Point d'entrée
```

## 🎯 Pages & Sections

### 🏠 **Page d'Accueil** (`/`)

1. **Barre d'annonce** - Animation douce + reflet doré
2. **Header sticky** - Transformation fluide + switch RTL
3. **Hero magistral** - Reveal masque zellige + cursor-loupe
4. **Frise temporelle** - Scroll-telling (2020→2024)
5. **Savoir-faire** - 4 cartes avec parallaxe
6. **Valeurs** - Grille 6 cartes avec micro-gravures
7. **CTA croisée** - Split view aimanté Pros/Gourmets
8. **Footer** - Marbre + laiton + reflets cycliques

### ⚙️ **Page Processus** (`/processus`) - **NOUVEAU !**

1. **Process Hero** - Diptyque main & matière avec fumée froide
2. **4 Étapes Artisanales** - Stepper vertical avec micro-animations
   - Sélection Premium (timbre "approuvé")
   - Salaison Naturelle (grains scintillants)
   - Fumage Artisanal (fumée suit ligne dorée)
   - Affinage Contrôlé (jauge hygrométrie)
3. **Guide Complet** - 7 rubriques avec TOC latéral interactif
4. **CTA croisée** - Identique à la page d'accueil
5. **Footer** - Identique avec certifications

## 🌐 Traductions

### Langues supportées

- **FR** : Français (par défaut)
- **EN** : English
- **ES** : Español  
- **AR** : العربية (RTL)

### Changement de langue

- Sélecteur dans le header
- Sélecteur dans le footer
- Switch RTL automatique pour l'arabe
- Persistance de la sélection

## 🎨 Palette de Couleurs

### Oxblood Heritage

- **Profonds**: Oxblood #8B0000, Charcoal #2F2F2F
- **Neutres**: Ivoire #F8F6F0, Crème #F5F2E8, Pierre #E8E6E1  
- **Accents**: Laiton #B8860B, Olive #808000, Safran #F4A460

## 🔧 Technologies

- **React 18** + **Vite**
- **React Router DOM** pour la navigation multi-pages
- **Framer Motion** pour les animations premium
- **Tailwind CSS** pour le design system
- **Lucide React** pour les icônes
- **Support RTL** natif

## 📱 Responsive

- **Desktop** : Expérience complète avec cursor-loupe
- **Tablet** : Adaptations tactiles optimisées
- **Mobile** : Interface simplifiée, animations préservées

## 🏆 Niveau Awwwards

### ✓ Checklist Validée

- [x] **Narration fluide** - Histoire 2020→2024 engageante
- [x] **Transitions inédites** - Masques zellige, fumée rideau
- [x] **Motion cohérent** - Timings uniformes (800-1200ms)
- [x] **Iconographie premium** - Lucide React, halos subtils
- [x] **Multilingue soigné** - RTL arabe parfait
- [x] **Halal valorisé** - Certification avec glint
- [x] **WTF moment élégant** - Reveal Hero sans gimmick

### 💎 Détails Ultra-Premium

- **Fil doré** connectant toutes les sections
- **Effets specular** sur métaux et laiton
- **Particules de sel** animées en cave
- **Reflets couteau** selon angle lumière
- **Mécanique horlogerie** pour maturation traditionnelle

## 🎪 Démonstration

### 🏠 **Page d'Accueil** (`/`)

1. **Chargement** - Animation de loading élégante
2. **Hero** - Reveal masque zellige spectaculaire
3. **Scroll** - Frise temporelle avec pinning
4. **Hover** - Micro-interactions sur toutes les cartes
5. **Langues** - Switch FR/EN/ES/AR fluide
6. **Navigation** - Clic "Processus" dans le header

### ⚙️ **Page Processus** (`/processus`)

1. **Process Hero** - Diptyque artisan avec sel qui tombe
2. **Stepper Vertical** - 4 étapes avec animations sensorielles
3. **Guide Interactif** - TOC latéral avec progress de lecture
4. **Micro-animations** - Sel scintillant, fumée, jauge hygrométrie
5. **Navigation** - Retour "Histoire" dans le header
6. **Mobile** - Expérience adaptée tactile

---

## 🌟 Résultat

Une landing page qui respire la patience de la maturation, la précision du geste artisanal, et la noblesse du processus halal. Chaque détail concourt à une expérience premium digne d'Awwwards !

**Prêt pour production** ✨
