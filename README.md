# EDOU SERVICE

Site vitrine pour EDOU SERVICE, agence immobilière basée à Lomé, au Togo.

Le site présente les services de l'agence et permet aux visiteurs de la contacter ou de demander un accompagnement.

## Pages

- Accueil
- À propos
- Services
- Inscription
- Contact

## Technologies

- React et TypeScript
- Vite
- Tailwind CSS
- React Router
- React Hook Form et Zod
- EmailJS pour l'envoi des formulaires

## Installation

Prérequis : Node.js 18 ou une version ultérieure et npm.

```bash
git clone https://github.com/benit-authentic/let-s-go.git
cd let-s-go
npm install
```

Copiez `.env.example` vers `.env`, puis renseignez les valeurs nécessaires. Sous PowerShell :

```powershell
Copy-Item .env.example .env
```

Sous macOS ou Linux :

```bash
cp .env.example .env
```

Lancez le serveur de développement :

```bash
npm run dev
```

Vite sert le site à l'adresse `http://localhost:8080`.

## Variables d'environnement

Les variables requises sont listées dans [`.env.example`](./.env.example). Elles couvrent les identifiants EmailJS et les coordonnées de contact.

Les variables préfixées par `VITE_` sont intégrées au code exécuté dans le navigateur et ne doivent pas contenir de secrets privés. La clé publique EmailJS est conçue pour être utilisée côté client ; configurez les restrictions et protections de votre compte EmailJS.

Lors d'un déploiement, configurez ces variables dans les paramètres de l'hébergeur et testez les formulaires après publication.

## Commandes

| Commande | Description |
| --- | --- |
| `npm run dev` | Démarre le serveur de développement |
| `npm run build` | Génère le site de production dans `dist/` |
| `npm run preview` | Prévisualise le build de production |
| `npm run lint` | Exécute ESLint |
| `npm run test` | Exécute les tests |

## Déploiement

Le dossier `dist/` peut être déployé sur un hébergeur de sites statiques, par exemple Vercel ou Netlify. Configurez les variables d'environnement nécessaires sur la plateforme avant de tester les formulaires.

# Configuration EmailJS et préproduction

Ce guide décrit les étapes à effectuer avant de tester ou de déployer le site.

## 1. Configurer EmailJS

1. Créez un compte EmailJS et configurez le service email.
2. Créez les modèles nécessaires au formulaire d'inscription et au formulaire de contact.
3. Copiez `.env.example` vers `.env`.
4. Remplacez les valeurs d'exemple par les identifiants de votre service, de vos modèles et votre clé publique EmailJS.

Les noms des variables attendues sont définis dans [`.env.example`](./.env.example). Pour le déploiement, renseignez ces variables dans les paramètres de l'hébergeur plutôt que dans les fichiers du dépôt.

## 2. Vérifier les coordonnées

Vérifiez les numéros de téléphone et l'adresse email utilisés par le site. Les valeurs d'exemple se trouvent dans `.env.example`; assurez-vous que les coordonnées correspondent à celles que l'agence souhaite publier.

## 3. Protéger la configuration

Les variables préfixées par `VITE_` sont accessibles au code du navigateur. La clé publique EmailJS est destinée à cet usage, mais ne la confondez pas avec une clé privée ou un mot de passe. Ne placez aucune donnée secrète dans ces variables et configurez les protections disponibles dans EmailJS.

Le fichier `.env` local est ignoré par Git. Vérifiez néanmoins les fichiers suivis et l'historique du dépôt avant publication; une valeur supprimée d'un fichier peut rester présente dans un commit antérieur.

## 4. Tester localement

```bash
npm run dev
```

Testez les formulaires d'inscription et de contact ainsi que les liens de téléphone et WhatsApp. Vérifiez la réception des messages et le comportement affiché en cas d'échec.

## 5. Construire et déployer

```bash
npm run lint
npm run test
npm run build
npm run preview
```

Avant la mise en production, configurez les variables sur l'hébergeur, activez HTTPS et effectuez un test réel des parcours de contact après déploiement.


## Publication et droits

Aucun fichier de licence n'est défini dans ce dépôt. Avant de le rendre public, confirmez que vous avez l'autorisation de publier les sources et les éléments de marque du projet. La visibilité publique d'un dépôt ne constitue pas une licence de réutilisation.
