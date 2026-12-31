# UniClub – Gestion des clubs universitaires

## 1. Présentation du projet

UniClub est une application web Full Stack développée avec la stack MERN dans le cadre d'un projet académique à l'École Polytechnique de Sousse.

L'objectif de cette application est de faciliter la gestion des clubs universitaires, des événements, des ateliers, des membres et des avis à travers une plateforme centralisée, sécurisée et accessible en ligne.

## 2. Liens du projet

- Application : https://uniclubmern.vercel.app
- API Backend : https://uniclubmern.onrender.com
- GitHub : https://github.com/emna-mkhinini/uniclubmern

## 3. Fonctionnalités principales

### Espace membre

- Création d'un compte et authentification.
- Consultation des événements et des ateliers.
- Participation aux événements.
- Consultation de ses événements.
- Création et modification du profil personnel.
- Publication, modification et suppression des avis personnels.
- Changement du thème clair ou sombre.
- Déconnexion sécurisée.

### Espace administrateur

- Tableau de bord d'administration.
- Gestion des événements.
- Gestion des ateliers.
- Gestion des utilisateurs et de leurs rôles.
- Modération des avis.
- Génération de descriptions d'événements avec Gemini.

## 4. Technologies utilisées

| Technologie | Utilisation |
|---|---|
| MongoDB Atlas | Base de données cloud |
| Mongoose | Modélisation des données |
| Express.js | Création de l'API REST |
| Node.js | Environnement d'exécution backend |
| React.js | Interface utilisateur |
| Vite | Développement et compilation frontend |
| Redux Toolkit | Gestion de l'état global |
| Context API | Gestion du thème |
| React Router | Navigation entre les pages |
| Axios | Communication avec l'API |
| JWT | Authentification |
| bcryptjs | Hachage des mots de passe |
| Gemini API | Génération de descriptions |
| Git et GitHub | Gestion des versions |
| Render | Hébergement du backend |
| Vercel | Hébergement du frontend |

## 5. Architecture de l'application

L'application repose sur une architecture client-serveur.

```text
Utilisateur
     |
Frontend React - Vercel
     |
API REST / HTTP / JSON / JWT
     |
Backend Express - Render
     |
MongoDB Atlas
```

Le backend respecte le principe de séparation des responsabilités (Separation of Concerns) à travers les modèles, les contrôleurs, les routes et les middlewares.

## 6. Modélisation de la base de données

L'application contient cinq modèles Mongoose.

| Modèle | Description |
|---|---|
| User | Informations et authentification des utilisateurs |
| Profile | Informations personnelles des membres |
| Event | Informations des événements et participants |
| Workshop | Ateliers associés aux événements |
| Review | Avis et notes des membres |

### Relations entre les modèles

- User – Profile : One-to-One (1:1).
- User – Event : Many-to-Many (N:N).
- Event – Workshop : One-to-Many (1:N).
- User – Review : One-to-Many (1:N).
- Event – Review : One-to-Many (1:N).

La relation Many-to-Many est représentée par un tableau de références ObjectId dans le modèle Event.

La méthode `.populate()` permet de récupérer les informations des documents associés.

## 7. Organisation du projet

```text
UniClub/
├── client/
│   ├── public/
│   │   └── images/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── layouts/
│   │   ├── pages/
│   │   ├── redux/
│   │   ├── services/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── vercel.json
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middlewares/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── package.json
│   └── server.js
├── .gitignore
└── README.md
```

## 8. Authentification et sécurité

L'application utilise JWT pour authentifier les utilisateurs et bcryptjs pour hacher les mots de passe avant leur stockage.

La gestion des autorisations repose sur deux rôles :

- Admin : administration de la plateforme.
- Member : consultation et participation aux activités.

Les middlewares `protect` et `adminOnly` permettent de sécuriser les routes du backend.

Le frontend utilise Redux Toolkit pour gérer la session, Axios Interceptors pour transmettre automatiquement le token JWT et ProtectedRoute pour protéger les pages privées.

Les informations confidentielles sont stockées dans des variables d'environnement et ne sont pas publiées sur GitHub.

## 9. Principales routes de l'API

| Méthode | Route | Description |
|---|---|---|
| POST | /api/users/register | Inscription |
| POST | /api/users/login | Connexion |
| GET | /api/users/profile | Utilisateur connecté |
| GET | /api/events | Liste des événements |
| GET | /api/events/:id | Détails d'un événement |
| POST | /api/events | Création d'un événement |
| PUT | /api/events/:id | Modification |
| DELETE | /api/events/:id | Suppression |
| POST | /api/events/:id/join | Participation |
| DELETE | /api/events/:id/leave | Annulation de participation |
| GET | /api/workshops | Liste des ateliers |
| GET | /api/profiles/me | Profil personnel |
| GET | /api/reviews | Liste des avis |
| GET | /api/health | État de l'API et de la base de données |

## 10. Installation et exécution locale

### Prérequis

- Node.js
- npm
- Git
- Un compte MongoDB Atlas

### Cloner le projet

```bash
git clone https://github.com/emna-mkhinini/uniclubmern.git
cd uniclubmern
```

### Configuration du backend

```bash
cd server
npm install
```

Créer un fichier `.env` dans le dossier server :

```env
PORT=3000
MONGO_URI=votre_uri_mongodb
JWT_SECRET=votre_secret_jwt
GEMINI_API_KEY=votre_cle_gemini
CLIENT_URL=http://localhost:5173
```

Lancer le serveur :

```bash
npm run dev
```

### Configuration du frontend

Dans un deuxième terminal :

```bash
cd client
npm install
```

Créer un fichier `.env` dans le dossier client :

```env
VITE_API_URL=http://localhost:3000/api
```

Lancer l'application :

```bash
npm run dev
```

L'application est accessible à l'adresse :

http://localhost:5173

## 11. Déploiement cloud

Le projet utilise trois services cloud :

- MongoDB Atlas pour la base de données.
- Render pour le backend Express.
- Vercel pour le frontend React.

Les variables d'environnement permettent de configurer la communication entre les différents services.

La configuration CORS autorise les requêtes provenant du frontend.

Le fichier `vercel.json` permet de gérer les routes React lors de l'actualisation des pages.

## 12. Techniques React appliquées

- Composants réutilisables et props.
- JSX et rendu conditionnel.
- Hooks useState, useEffect et useContext.
- Formulaires contrôlés.
- Context API.
- Redux Toolkit.
- React Router.
- Layout et Outlet.
- useParams et useNavigate.
- Axios et Axios Interceptors.
- ProtectedRoute.
- Persistance avec localStorage.
