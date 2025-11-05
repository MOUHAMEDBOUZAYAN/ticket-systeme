# Système de Tickets

## Description
Système de gestion de tickets avec authentification JWT et gestion des rôles.

## Structure du Projet
```
Ticketing System/
├── Client/                 # Frontend React.js
│   ├── src/
│   │   ├── components/     # Composants React
│   │   │   ├── auth/       # Composants d'authentification
│   │   │   ├── dashboard/  # Tableaux de bord
│   │   │   ├── tickets/    # Composants des tickets
│   │   │   ├── users/      # Composants des utilisateurs
│   │   │   └── common/     # Composants communs
│   │   ├── pages/          # Pages de l'application
│   │   ├── contexts/       # Contextes React
│   │   ├── services/       # Services API
│   │   ├── hooks/          # Hooks personnalisés
│   │   ├── utils/          # Utilitaires
│   │   └── styles/         # Fichiers CSS
│   └── package.json
├── Server/                 # Backend Express.js
│   ├── config/            # Configuration
│   ├── controllers/       # Contrôleurs (auth, users, tickets)
│   ├── database/          # Scripts SQL
│   ├── middleware/        # Middlewares (auth, validation, errors)
│   ├── routes/            # Routes API (auth, users, tickets)
│   ├── utils/             # Utilitaires
│   └── package.json
└── README.md
```

## Installation
1. Installer les dépendances du serveur : `cd Server && npm install`
2. Installer les dépendances du client : `cd Client && npm install`
3. Configurer la base de données PostgreSQL
4. Configurer les variables d'environnement

## Utilisation
- Démarrer le serveur : `cd Server && npm run dev`
- Démarrer le client : `cd Client && npm run dev`

## Rôles
- **User** : Créer et voir ses propres tickets
- **Support** : Voir et mettre à jour tous les tickets
- **Admin** : Gérer les utilisateurs et tous les tickets
