# Plateforme Académique Aube Nouvelle — API REST

![Node.js](https://img.shields.io/badge/Node.js-18%2B-339933?logo=node.js)
![Express](https://img.shields.io/badge/Express-5-000000?logo=express)
![MongoDB](https://img.shields.io/badge/MongoDB-7.0-47A248?logo=mongodb)
![Docker](https://img.shields.io/badge/Docker-Compose-2496ED?logo=docker)

API REST de la plateforme académique numérique basée sur une architecture microservices. Permet la gestion des étudiants, enseignants, cours, inscriptions, notes, paiements et notifications.

---

## Architecture

```
┌──────────────┐     ┌──────────────┐     ┌──────────────┐
│   Client     │────▶│ API Gateway  │────▶│ Microservices│
│ (Swagger/App)│     │   :3000      │     │  :3001-3006  │
└──────────────┘     └──────┬───────┘     └──────┬───────┘
                            │                     │
                            │             ┌───────▼───────┐
                            │             │    MongoDB    │
                            └─────────────│  :27017-27022 │
                                          └───────────────┘
```

L'API Gateway est le point d'entrée unique. Elle gère l'authentification JWT et route les requêtes vers les microservices appropriés. Chaque service possède sa propre base MongoDB.

---

## Prérequis

- **Node.js** >= 18
- **Docker** & **Docker Compose**
- **npm**

---

## Installation rapide

### 1. Cloner le dépôt

```bash
git clone <url-du-depot>
cd u-auben-service-vibe
```

### 2. Installer les dépendances

```bash
# Dépendances racine (concurrently)
npm install

# Dépendances de chaque service
npm install --prefix api-gateway
npm install --prefix user-service
npm install --prefix course-service
npm install --prefix enrollment-service
npm install --prefix grading-service
npm install --prefix billing-service
npm install --prefix notification-service
```

Ou en une seule commande :

```bash
npm install && for dir in api-gateway user-service course-service enrollment-service grading-service billing-service notification-service; do (cd "$dir" && npm install); done
```

### 3. Démarrer MongoDB

```bash
docker compose up -d
```

Vérifier que les 6 conteneurs MongoDB sont opérationnels :

```bash
docker ps --format "table {{.Names}}\t{{.Status}}"
```

### 4. Initialiser la base de données

```bash
node scripts/seed.js
```

Cette commande crée les données de test :

- **Admin** : `admin@auben.bf`
- **Enseignant** : `teacher@auben.bf`
- **Étudiants** : `student@auben.bf`, `student2@auben.bf`
- **UEs** : Programmation Web, Base de Données, Réseaux
- **Cours** : Introduction au Web, Node.js Avancé, SQL et NoSQL
- **Inscriptions** : 2 inscriptions actives

### 5. Démarrer les services

```bash
npm run start
```

Vous devriez voir :

```
API Gateway is running on port 3000
User Service running on port 3001
Course Service running on port 3002
Enrollment Service running on port 3003
Grading Service running on port 3004
Billing Service running on port 3005
Notification Service running on port 3006
MongoDB connected for User Service
MongoDB connected for Course Service
...
```

### 6. Accéder à Swagger

Ouvrir [http://localhost:3000/api-docs](http://localhost:3000/api-docs)

---

## Identifiants de test

| Rôle       | Email                | Mot de passe |
|------------|----------------------|--------------|
| Admin      | admin@auben.bf       | admin123     |
| Enseignant | teacher@auben.bf     | teacher123   |
| Étudiant   | student@auben.bf     | student123   |
| Étudiant   | student2@auben.bf    | student123   |

---

## Services

| Service              | Port | Rôle                                 | MongoDB  |
|----------------------|------|--------------------------------------|----------|
| **api-gateway**      | 3000 | Point d'entrée unique, JWT, Swagger  | —        |
| **user-service**     | 3001 | Authentification, étudiants, enseignants | 27017 |
| **course-service**   | 3002 | Cours, unités d'enseignement (UE)    | 27018    |
| **enrollment-service** | 3003 | Inscriptions aux cours              | 27019    |
| **grading-service**  | 3004 | Notes des étudiants                  | 27020    |
| **billing-service**  | 3005 | Paiements (Mobile Money simulé)      | 27021    |
| **notification-service** | 3006 | Notifications push                 | 27022    |

---

## Guide d'utilisation avec Swagger

1. Ouvrir [http://localhost:3000/api-docs](http://localhost:3000/api-docs)
2. Cliquer sur `POST /auth/login` → **Try it out**
3. Entrer les identifiants admin :
   ```json
   { "email": "admin@auben.bf", "password": "admin123" }
   ```
4. Cliquer **Execute** → Copier le token JWT reçu
5. Cliquer **Authorize** (en haut) → Coller `Bearer <token>` → **Authorize**
6. Tester n'importe quel endpoint protégé (GET /etudiants, POST /cours, etc.)

---

## Endpoints API

| Catégorie | Méthode | Endpoint | Rôle requis |
|-----------|---------|----------|-------------|
| **Auth** | POST | `/auth/login` | Public |
| **Étudiants** | GET | `/etudiants` | Auth |
| | POST | `/etudiants` | Admin |
| | GET | `/etudiants/{id}` | Auth |
| | PUT | `/etudiants/{id}` | Admin |
| | PATCH | `/etudiants/{id}` | Admin, Student (self) |
| | DELETE | `/etudiants/{id}` | Admin |
| **Enseignants** | GET | `/enseignants` | Auth |
| | POST | `/enseignants` | Admin |
| | GET | `/enseignants/{id}` | Auth |
| | GET | `/enseignants/{id}/cours` | Auth |
| **UEs** | GET | `/ue` | Auth |
| | POST | `/ue` | Admin |
| | GET | `/ue/{id}` | Auth |
| | PUT | `/ue/{id}` | Admin |
| | DELETE | `/ue/{id}` | Admin |
| | GET | `/ue/{id}/cours` | Auth |
| **Cours** | GET | `/cours` | Auth |
| | POST | `/cours` | Admin |
| | GET | `/cours/{id}` | Auth |
| | PUT | `/cours/{id}` | Admin |
| | DELETE | `/cours/{id}` | Admin |
| **Inscriptions** | GET | `/etudiants/{id}/inscriptions` | Auth |
| | POST | `/etudiants/{id}/inscriptions` | Auth |
| | GET | `/etudiants/{id}/inscriptions/{insId}` | Auth |
| | DELETE | `/etudiants/{id}/inscriptions/{insId}` | Auth |
| **Notes** | GET | `/etudiants/{id}/notes` | Auth |
| | POST | `/etudiants/{id}/notes` | Admin, Enseignant |
| | GET | `/etudiants/{id}/notes/{ueId}` | Auth |
| | PUT | `/etudiants/{id}/notes/{ueId}` | Admin, Enseignant |
| | DELETE | `/etudiants/{id}/notes/{ueId}` | Admin, Enseignant |
| **Paiements** | GET | `/etudiants/{id}/paiements` | Auth |
| | POST | `/etudiants/{id}/paiements` | Auth |
| | GET | `/paiements/{id}` | Auth |
| | GET | `/paiements/{id}/statut` | Auth |
| **Notifications** | GET | `/etudiants/{id}/notifications` | Auth |
| | POST | `/etudiants/{id}/notifications` | Admin |
| | GET | `/notifications/{id}` | Auth |
| | PUT | `/notifications/{id}` | Auth |
| | DELETE | `/notifications/{id}` | Auth |

---

## Exécution avec Docker Compose (services inclus)

Si vous souhaitez exécuter l'ensemble de l'application (MongoDB + services Node.js) dans Docker :

### 1. Créer les Dockerfiles

Chaque service a besoin d'un `Dockerfile`. Exemple pour `api-gateway/Dockerfile` :

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install --production
COPY . .
EXPOSE 3000
CMD ["node", "server.js"]
```

Créez un `Dockerfile` identique dans chaque service (en adaptant le port dans `EXPOSE`).

### 2. Créer le fichier `docker-compose.full.yml`

```yaml
services:
  # --- MongoDB ---
  mongo-user:
    image: mongo:7.0
    container_name: mongo-user
    volumes:
      - mongo-user-data:/data/db
    networks:
      - app-network

  mongo-course:
    image: mongo:7.0
    container_name: mongo-course
    volumes:
      - mongo-course-data:/data/db
    networks:
      - app-network

  mongo-enrollment:
    image: mongo:7.0
    container_name: mongo-enrollment
    volumes:
      - mongo-enrollment-data:/data/db
    networks:
      - app-network

  mongo-grading:
    image: mongo:7.0
    container_name: mongo-grading
    volumes:
      - mongo-grading-data:/data/db
    networks:
      - app-network

  mongo-billing:
    image: mongo:7.0
    container_name: mongo-billing
    volumes:
      - mongo-billing-data:/data/db
    networks:
      - app-network

  mongo-notification:
    image: mongo:7.0
    container_name: mongo-notification
    volumes:
      - mongo-notification-data:/data/db
    networks:
      - app-network

  # --- Services ---
  api-gateway:
    build: ./api-gateway
    container_name: api-gateway
    ports:
      - "3000:3000"
    environment:
      PORT: 3000
      JWT_SECRET: ${JWT_SECRET:-changeme}
      USER_SERVICE_URL: http://user-service:3001
      COURSE_SERVICE_URL: http://course-service:3002
      ENROLLMENT_SERVICE_URL: http://enrollment-service:3003
      GRADING_SERVICE_URL: http://grading-service:3004
      BILLING_SERVICE_URL: http://billing-service:3005
      NOTIFICATION_SERVICE_URL: http://notification-service:3006
    depends_on:
      - user-service
      - course-service
      - enrollment-service
      - grading-service
      - billing-service
      - notification-service
    networks:
      - app-network

  user-service:
    build: ./user-service
    container_name: user-service
    environment:
      PORT: 3001
      MONGO_URI: mongodb://mongo-user:27017/user-service
      JWT_SECRET: ${JWT_SECRET:-changeme}
      COURSE_SERVICE_URL: http://course-service:3002
    depends_on:
      - mongo-user
    networks:
      - app-network

  course-service:
    build: ./course-service
    container_name: course-service
    environment:
      PORT: 3002
      MONGO_URI: mongodb://mongo-course:27017/course-service
      ENROLLMENT_SERVICE_URL: http://enrollment-service:3003
    depends_on:
      - mongo-course
    networks:
      - app-network

  enrollment-service:
    build: ./enrollment-service
    container_name: enrollment-service
    environment:
      PORT: 3003
      MONGO_URI: mongodb://mongo-enrollment:27017/enrollment-service
    depends_on:
      - mongo-enrollment
    networks:
      - app-network

  grading-service:
    build: ./grading-service
    container_name: grading-service
    environment:
      PORT: 3004
      MONGO_URI: mongodb://mongo-grading:27017/grading-service
    depends_on:
      - mongo-grading
    networks:
      - app-network

  billing-service:
    build: ./billing-service
    container_name: billing-service
    environment:
      PORT: 3005
      MONGO_URI: mongodb://mongo-billing:27017/billing-service
      NOTIFICATION_SERVICE_URL: http://notification-service:3006
    depends_on:
      - mongo-billing
    networks:
      - app-network

  notification-service:
    build: ./notification-service
    container_name: notification-service
    environment:
      PORT: 3006
      MONGO_URI: mongodb://mongo-notification:27017/notification-service
    depends_on:
      - mongo-notification
    networks:
      - app-network

volumes:
  mongo-user-data:
  mongo-course-data:
  mongo-enrollment-data:
  mongo-grading-data:
  mongo-billing-data:
  mongo-notification-data:

networks:
  app-network:
    driver: bridge
```

### 3. Créer un fichier `.env` à la racine

```
JWT_SECRET=un-secret-tres-long-et-aleatoire
```

### 4. Lancer l'application complète

```bash
docker compose -f docker-compose.full.yml up -d
```

### 5. Exécuter le script de seed

```bash
docker exec -it api-gateway node scripts/seed.js
```

Note : Le script de seed doit être copié dans l'image Docker ou monté via un volume.

---

## Sécurité

Le projet intègre les mesures de sécurité suivantes :

| Mesure | Détail |
|--------|--------|
| **Helmet** | En-têtes HTTP sécurisés (CSP, HSTS, X-Frame-Options, etc.) sur tous les services |
| **Rate limiting** | 5 tentatives de connexion max toutes les 15 min sur `/auth/login` |
| **Validation des entrées** | Nettoyage des caractères `$` et `.` pour prévenir les injections NoSQL |
| **Protection PATCH** | Liste blanche des champs modifiables (`nom`, `prenom`, `email`, `matricule`) |
| **JWT** | Signature obligatoire via variable d'environnement `JWT_SECRET`, pas de fallback |
| **Isolation réseau** | Les services écoutent uniquement sur `127.0.0.1` en local |
| **Limite de taille** | Corps des requêtes limité à 10 Ko |
| **Mots de passe** | Hashés avec bcrypt (12 rounds) |
| **Secrets** | `.env` exclus du versionnage via `.gitignore` |

---

## Kubernetes (Roadmap)

Le projet est conçu pour être déployé sur Kubernetes :

- **Health checks** : Chaque service expose `/healthz` et `/readyz`
- **Configuration** : Variables d'environnement (prêtes pour ConfigMaps / Secrets)
- **Stateless** : Aucun état local, tout est dans MongoDB
- **Images Docker** : Dockerfiles à créer par service (voir section Docker Compose)

Étapes pour Kubernetes :

1. Créer les `Dockerfile` pour chaque service
2. Construire et pousser les images vers un registry
3. Créer les manifests Kubernetes :
   - `Deployment` + `Service` par service
   - `ConfigMap` pour les configurations non sensibles
   - `Secret` pour `JWT_SECRET` et les URI MongoDB
   - `StatefulSet` pour MongoDB (ou utiliser MongoDB Atlas)
4. Ajouter `PodDisruptionBudget` et `HorizontalPodAutoscaler`

---

## Dépannage

| Problème | Solution |
|----------|----------|
| **Port déjà utilisé** | `lsof -ti :3000 :3001 :3002 :3003 :3004 :3005 :3006 \| xargs kill -9` |
| **MongoDB refuse la connexion** | `docker compose up -d` et attendre 5 secondes |
| **Seed échoue** | Vérifier que les conteneurs MongoDB sont en ligne : `docker ps` |
| **Token invalide** | Se reconnecter via `POST /auth/login` |
| **Module introuvable** | `npm install` dans le service concerné |
| **Connexion refusée sur un service** | Vérifier que le service est bien démarré : `lsof -ti :3001` |
| **Swagger ne charge pas** | Vérifier que l'API Gateway tourne sur le port 3000 |

---

## Structure du projet

```
u-auben-service-vibe/
├── api-gateway/              # Point d'entrée : proxy, JWT, Swagger
│   ├── middleware/
│   │   └── sanitize.js       # Nettoyage des entrées
│   ├── server.js
│   └── swagger.yaml          # Documentation OpenAPI 3.0
├── user-service/             # Auth, étudiants, enseignants
│   ├── models/User.js
│   ├── routes/{auth, etudiants, enseignants}.js
│   └── server.js
├── course-service/           # Cours et UEs
│   ├── models/{Cours, UE}.js
│   ├── routes/{cours, ue}.js
│   └── server.js
├── enrollment-service/       # Inscriptions
│   ├── models/Inscription.js
│   ├── routes/inscriptions.js
│   └── server.js
├── grading-service/          # Notes
│   ├── models/Note.js
│   ├── routes/notes.js
│   └── server.js
├── billing-service/          # Paiements (Mobile Money)
│   ├── models/Paiement.js
│   ├── routes/paiements.js
│   └── server.js
├── notification-service/     # Notifications
│   ├── models/Notification.js
│   ├── routes/notifications.js
│   └── server.js
├── scripts/
│   └── seed.js               # Script d'initialisation
├── docker-compose.yml        # MongoDB uniquement (dev)
├── package.json              # Ordonnancement des services
└── .gitignore
```

---

## Licence

Projet pédagogique — Université Aube Nouvelle.
