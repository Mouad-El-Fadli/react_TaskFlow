# Gestionnaire de tâches React

Application CRUD de gestion de tâches réalisée avec React, Vite, React Router,
useContext et json-server.

## Installation

```bash
npm install
```

## Démarrage

```bash
npm start
```

Cette commande démarre simultanément :

- l'application React sur `http://localhost:5173`
- l'API json-server sur `http://localhost:3001`

Pour démarrer les services séparément :

```bash
npm run dev
npm run server
```

## API

La base de données est stockée dans `db.json`.

- `GET /tasks` : liste les tâches
- `POST /task` : ajoute une tâche
- `PUT /task/:id` : modifie une tâche
- `DELETE /task/:id` : supprime une tâche

Les routes `/task` sont réécrites vers les ressources `/tasks` par
`routes.json`.
