# 🏢 EDOU SERVICE - Site Web Immobilier

<div align="center">

![EDOU SERVICE](public/logo-edou-services.png)

**Gestion Immobilière Professionnelle à Lomé, Togo**

*Efficacité • Fiabilité • Transparence*

[![React](https://img.shields.io/badge/React-18.3-61DAFB?logo=react&logoColor=white)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-5.4-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38B2AC?logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)

[🌐 Voir le site](https://edouservice.com) • [📖 Documentation](#-documentation) • [🚀 Déploiement](#-déploiement)

</div>

---

## 📋 À propos du projet

Site web vitrine professionnel et moderne pour **EDOU SERVICE**, agence immobilière spécialisée dans la gestion locative et l'accompagnement immobilier au Togo.

### 🎯 Objectifs

- Présenter l'entreprise de manière professionnelle et rassurante
- Mettre en avant les services immobiliers proposés
- Faciliter l'inscription et le contact avec les clients potentiels
- Offrir une expérience utilisateur fluide et moderne

### ✨ Fonctionnalités principales

- ✅ **Site 100% responsive** - Optimisé pour mobile, tablette et desktop
- ✅ **Formulaires intelligents** - Double envoi Email (EmailJS) + WhatsApp
- ✅ **Bouton WhatsApp flottant** - Contact direct sur toutes les pages
- ✅ **Animations modernes** - Interface fluide avec Framer Motion
- ✅ **Design professionnel** - Identité visuelle rouge/noir/blanc
- ✅ **SEO optimisé** - Meta tags et structure sémantique
- ✅ **Performance** - Chargement ultra-rapide avec Vite

---

## 🛠️ Technologies utilisées

### Frontend
- **React 18.3** - Framework UI moderne
- **TypeScript 5.8** - Typage statique pour un code robuste
- **Vite 5.4** - Build tool ultra-rapide
- **Tailwind CSS 3.4** - Framework CSS utility-first
- **Framer Motion** - Animations fluides et performantes

### UI Components
- **shadcn/ui** - Composants accessibles et personnalisables
- **Radix UI** - Primitives UI headless
- **Lucide React** - Icônes modernes

### Formulaires & Validation
- **React Hook Form** - Gestion des formulaires
- **Zod** - Validation de schémas TypeScript
- **EmailJS** - Envoi d'emails sans backend

### Routing & State
- **React Router 6** - Navigation SPA
- **TanStack Query** - Gestion d'état serveur

---

## 🚀 Quick Start

### Prérequis

- **Node.js** 18+ ([Télécharger](https://nodejs.org/))
- **npm** ou **bun** (gestionnaire de paquets)

### Installation

```bash
# 1. Cloner le projet
git clone https://github.com/benit-authentic/edou-service-site.git
cd edou-service-site

# 2. Installer les dépendances
npm install

# 3. Configurer les variables d'environnement
cp .env.example .env
# Éditer le fichier .env avec vos clés

# 4. Vérifier la configuration
npm run check-env

# 5. Lancer le serveur de développement
npm run dev
```

Le site sera accessible sur **http://localhost:8080**

---

## ⚙️ Configuration

### Variables d'environnement

Créez un fichier `.env` à la racine avec :

```env
# EmailJS Configuration
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_TEMPLATE_ID_CONTACT=your_contact_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key

# Contact Information
VITE_WHATSAPP_NUMBER=+22892688509
VITE_PHONE_NUMBER=+22892688509
VITE_EMAIL=benitedouhsewa@gmail.com
```

📖 **Guide complet** : Consultez [EMAILJS_SETUP.md](./EMAILJS_SETUP.md) pour configurer EmailJS

### Vérification de la configuration

```bash
npm run check-env
```

---

## 📜 Scripts disponibles

| Commande | Description |
|----------|-------------|
| `npm run dev` | Démarre le serveur de développement |
| `npm run build` | Build pour la production |
| `npm run preview` | Prévisualise le build de production |
| `npm run lint` | Vérifie le code avec ESLint |
| `npm run test` | Lance les tests |
| `npm run check-env` | Vérifie la configuration des variables |

---

## 📁 Structure du projet

```
edou-service-site/
├── public/                    # Assets statiques
│   ├── logo-edou-services.png
│   └── robots.txt
├── src/
│   ├── assets/               # Images et médias
│   ├── components/           # Composants React
│   │   ├── home/            # Composants page d'accueil
│   │   ├── layout/          # Layout (Header, Footer, etc.)
│   │   └── ui/              # shadcn/ui components
│   ├── hooks/               # Hooks personnalisés
│   ├── lib/                 # Utilitaires et config
│   │   ├── emailjs-config.ts  # Configuration EmailJS
│   │   └── utils.ts
│   ├── pages/               # Pages de l'application
│   │   ├── Index.tsx        # Page d'accueil
│   │   ├── AboutPage.tsx    # À propos
│   │   ├── ServicesPage.tsx # Nos services
│   │   ├── InscriptionPage.tsx # Inscription
│   │   └── ContactPage.tsx  # Contact
│   ├── App.tsx              # Composant racine
│   └── main.tsx             # Point d'entrée
├── .env                     # Variables d'environnement (ignoré)
├── .env.example             # Exemple de configuration
└── package.json
```

---

## 🎨 Design System

### Couleurs principales
- **Rouge** `#ef4444` - Couleur de marque
- **Noir** `#1f2937` - Texte et contrastes
- **Blanc** `#ffffff` - Fond et espaces

### Typographie
- **Headings** : Playfair Display (serif)
- **Body** : Montserrat (sans-serif)

### Composants UI
Tous les composants suivent les principes de **shadcn/ui** :
- Accessibles (WCAG AA)
- Personnalisables
- Composables
- Performants

---

## 🌐 Pages du site

| Page | Route | Description |
|------|-------|-------------|
| 🏠 Accueil | `/` | Hero, services, témoignages |
| 🏢 À Propos | `/a-propos` | Historique, mission, valeurs |
| 🛠️ Services | `/services` | Détail des 5 services proposés |
| 📝 Inscription | `/inscription` | Formulaire inscription client |
| 📞 Contact | `/contact` | Coordonnées et formulaire contact |

---

## 🚀 Déploiement

### Build de production

```bash
npm run build
```

Les fichiers optimisés seront dans le dossier `dist/`

### Plateformes recommandées

#### Vercel (Recommandé)
```bash
npm install -g vercel
vercel
```

#### Netlify
```bash
npm install -g netlify-cli
netlify deploy --prod --dir=dist
```

#### Autres options
- GitHub Pages
- Cloudflare Pages
- AWS Amplify
- Firebase Hosting

### Variables d'environnement en production

⚠️ N'oubliez pas de configurer vos variables d'environnement dans les paramètres de votre plateforme de déploiement !

---

## 📖 Documentation

- [Configuration EmailJS](./EMAILJS_SETUP.md) - Guide complet pour configurer l'envoi d'emails
- [Variables d'environnement](./VARIABLES_ENV.md) - Gestion des variables
- [Configuration finale](./CONFIGURATION_FINALE.md) - Checklist avant production

---

## 🐛 Résolution de problèmes

### Le site ne démarre pas
```bash
# Nettoyez et réinstallez
rm -rf node_modules package-lock.json
npm install
npm run dev
```

### Les emails ne sont pas envoyés
1. Vérifiez votre configuration EmailJS
2. Consultez [EMAILJS_SETUP.md](./EMAILJS_SETUP.md)
3. Testez avec `npm run check-env`

### Erreurs TypeScript
```bash
npm run lint
```

---

## 📈 Performances

- ⚡ **Lighthouse Score** : 95+ (Performance)
- 🎨 **First Contentful Paint** : < 1.2s
- 📱 **Mobile optimisé** : 100% responsive
- ♿ **Accessibilité** : WCAG AA compliant

---

## 🤝 Contribution

Les contributions sont les bienvenues ! Si vous souhaitez améliorer le projet :

1. Forkez le projet
2. Créez une branche (`git checkout -b feature/AmazingFeature`)
3. Committez vos changements (`git commit -m 'Add some AmazingFeature'`)
4. Pushez vers la branche (`git push origin feature/AmazingFeature`)
5. Ouvrez une Pull Request

---

## 📝 Licence

Ce projet est la propriété de **EDOU SERVICE** et a été développé par **KBS-DIGITAL SARL**.

---

## 👨‍💻 Développeur

<div align="center">

### Bénit EDOUH-SEWA

**CTO chez KBS-DIGITAL SARL**

[![Email](https://img.shields.io/badge/Email-benitedouhsewa%40gmail.com-EA4335?logo=gmail&logoColor=white)](mailto:benitedouhsewa@gmail.com)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-bénit--edouh--sewa-0A66C2?logo=linkedin&logoColor=white)](https://linkedin.com/in/bénit-edouh-sewa-797b14268)
[![GitHub](https://img.shields.io/badge/GitHub-benit--authentic-181717?logo=github&logoColor=white)](https://github.com/benit-authentic)
[![WhatsApp](https://img.shields.io/badge/WhatsApp-Message%20direct-25D366?logo=whatsapp&logoColor=white)](https://wa.me/22892688509)

</div>

---

## 🏢 Client

**EDOU SERVICE**  
*Gestion immobilière professionnelle à Lomé, Togo*

- 📍 Lomé, Togo
- 📞 +228 92 68 85 09
- 📧 benitedouhsewa@gmail.com
- 🌐 [Site web](https://edouservice.com)

---

## 🙏 Remerciements

- [shadcn/ui](https://ui.shadcn.com/) - Pour les composants UI
- [Tailwind CSS](https://tailwindcss.com/) - Pour le framework CSS
- [Framer Motion](https://www.framer.com/motion/) - Pour les animations
- [EmailJS](https://www.emailjs.com/) - Pour l'envoi d'emails
- [Lucide](https://lucide.dev/) - Pour les icônes

---

<div align="center">

**Fait avec ❤️ par [Bénit EDOUH-SEWA](https://github.com/benit-authentic)**

© 2026 EDOU SERVICE - Tous droits réservés

</div>
# Step 1: Clone the repository using the project's Git URL.
git clone <YOUR_GIT_URL>

# Step 2: Navigate to the project directory.
cd <YOUR_PROJECT_NAME>

# Step 3: Install the necessary dependencies.
npm i

# Step 4: Start the development server with auto-reloading and an instant preview.
npm run dev
```

**Edit a file directly in GitHub**

- Navigate to the desired file(s).
- Click the "Edit" button (pencil icon) at the top right of the file view.
- Make your changes and commit the changes.

**Use GitHub Codespaces**

- Navigate to the main page of your repository.
- Click on the "Code" button (green button) near the top right.
- Select the "Codespaces" tab.
- Click on "New codespace" to launch a new Codespace environment.
- Edit files directly within the Codespace and commit and push your changes once you're done.

## What technologies are used for this project?

This project is built with:

- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS
- Framer Motion (animations)
- EmailJS (envoi d'emails)
- React Hook Form + Zod (formulaires)

## 📧 Configuration EmailJS

Pour que les formulaires d'inscription et de contact envoient des emails :

1. Consultez le guide complet : **[EMAILJS_SETUP.md](./EMAILJS_SETUP.md)**
2. Créez un compte gratuit sur [EmailJS](https://www.emailjs.com/)
3. Configurez vos templates d'email
4. Copiez vos clés dans le fichier **`.env`** à la racine :

```bash
# Exemple de .env
VITE_EMAILJS_SERVICE_ID=service_abc123
VITE_EMAILJS_TEMPLATE_ID=template_xyz789
VITE_EMAILJS_TEMPLATE_ID_CONTACT=template_contact_abc
VITE_EMAILJS_PUBLIC_KEY=abcdef123456

VITE_WHATSAPP_NUMBER=+22890123456
VITE_EMAIL=contact@edouservice.com
```

📝 **Note :** Sans configuration EmailJS, les formulaires enverront uniquement vers WhatsApp.

## 🚀 Déploiement

### Étapes avant déploiement

1. **Mettre à jour les coordonnées :**
   - Remplacer `+22890000000` par le vrai numéro WhatsApp
   - Vérifier l'email `contact@edouservice.com`

2. **Configurer EmailJS** (voir ci-dessus)

3. **Tester en local :**
   ```sh
   npm run build
   npm run preview
   ```

### Plateformes recommandées

- **Vercel** (recommandé) - Gratuit et ultra rapide
- **Netlify** - Gratuit avec excellent support
- **GitHub Pages** - Gratuit pour projets publics

## How can I deploy this project?

You can deploy this project using various hosting platforms like Vercel, Netlify, or any other static hosting service.

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run test` - Run tests
