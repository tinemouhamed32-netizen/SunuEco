# SUNU ECO

## Présentation
Sunu Eco est une plateforme intelligente de gestion des déchets et des collectes pour les collectivités sénégalaises. Elle vise à moderniser la gestion urbaine grâce à un système de signalement citoyen, à des missions d’agents de collecte et à une optimisation des tournées basée sur des données géographiques et des indicateurs de priorité.

## Problème identifié
Les villes rencontrent des difficultés liées à la gestion des déchets, au manque de coordination entre signalements et collectes, à la planification des tournées et au manque d’outils de décision intelligent.

## Solution
Sunu Eco propose une plateforme web avec :
- un module citoyen pour signaler les déchets et suivre leur évolution ;
- un module agent pour gérer ses missions de collecte ;
- un dashboard administrateur pour superviser les zones prioritaires ;
- un service IA pour estimer les besoins de collecte et recommander des tournées optimisées.

## Fonctionnalités
- Authentification sécurisée
- Signalements citoyens
- Missions pour agents de collecte
- Dashboard global pour administrateurs
- Cartographie des zones prioritaires
- Optimisation des tournées
- Service IA pour prédictions et recommandations
- Notifications de suivi

## Stack technique
- Frontend: React + TypeScript + Vite + Tailwind CSS
- Backend: NestJS + Node.js
- Base de données: PostgreSQL + PostGIS
- Service IA: Python + FastAPI
- Conteneurisation: Docker + Docker Compose

## Structure de projet
```text
sunu-eco/
├── frontend/
├── backend/
├── ai-service/
├── database/
├── docker/
├── docs/
├── docker-compose.yml
├── .env.example
├── README.md
└── package.json
```

## Installation locale
### 1) Frontend
```bash
cd frontend
npm install
npm run dev
```

### 2) Backend
```bash
cd backend
npm install
npm run start:dev
```

### 3) Service IA
```bash
cd ai-service
python -m venv .venv
. .venv/Scripts/activate
pip install -r requirements.txt
uvicorn app.main:app --reload --host 0.0.0.0 --port 8001
```

### 4) PostgreSQL / PostGIS
```bash
docker compose up -d postgres
```

## Variables d’environnement
Créer un fichier `.env` à partir de `.env.example`.

## Comptes de démonstration
- Citoyen: citizen@sunu.eco / 123456
- Agent: agent@sunu.eco / 123456
- Administrateur: admin@sunu.eco / 123456

## Lancement Docker
```bash
docker compose up --build
```

## API
Le backend expose les endpoints principaux sur `http://localhost:3001`.
Swagger est accessible ici : `http://localhost:3001/api-docs`

## Service IA
Le service AI est accessible sur `http://localhost:8001`.

## Évolutions
- intégration réelle de PostGIS et de données géospatiales complètes ;
- authentification JWT réelle avec refresh tokens ;
- modèles ML réels pour la prédiction ;
- optimisation plus avancée des tournées avec OR-Tools ou OSRM ;
- notification temps réel via WebSocket.
