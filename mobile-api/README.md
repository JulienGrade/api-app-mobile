# API Mobile - Express + TypeScript

Ce projet est une API REST de type production construite avec Express et
TypeScript. Elle est conçue comme support pédagogique pour le
développement d'applications mobiles.

L'API inclut :

-   Authentification JWT (access token + refresh token avec rotation)
-   Autorisation basée sur les rôles (USER / ADMIN)
-   CRUD des catégories
-   CRUD des articles
-   Pagination, filtrage et tri
-   Documentation Swagger
-   Base de données SQLite (aucune installation de base externe requise)

------------------------------------------------------------------------

## Prérequis

-   Node.js 20 LTS recommandé
-   npm

------------------------------------------------------------------------

## Installation

Cloner le dépôt :

    git clone <votre-url-de-repository>
    cd mobile-api

Lancer l'installation complète :

    npm run setup

Démarrer le serveur :

    npm run dev

------------------------------------------------------------------------

## URLs de l'application

URL de base de l'API :

    http://localhost:3000

Documentation Swagger :

    http://localhost:3000/docs

------------------------------------------------------------------------

## Comptes de test

### Utilisateur Standard

Email :

    demo@demo.com

Mot de passe :

    Password123!

### Administrateur

Email :

    admin@demo.com

Mot de passe :

    Admin123!

------------------------------------------------------------------------

## Flux d'authentification (Recommandé Mobile)

1.  Appeler :

    POST /auth/login

2.  Stocker :

    -   accessToken en mémoire
    -   refreshToken dans un stockage sécurisé (Keychain / Keystore)

3.  Envoyer les requêtes authentifiées avec l'en-tête :

    Authorization: Bearer `<accessToken>`{=html}

4.  Si une requête retourne 401 :

    -   Appeler :

    POST /auth/refresh

    -   Remplacer les deux tokens
    -   Réessayer la requête initiale

5.  Déconnexion :

    POST /auth/logout

------------------------------------------------------------------------

## Rôles

USER : - Peut lire les catégories et les articles

ADMIN : - Peut créer, modifier et supprimer des catégories - Peut créer,
modifier et supprimer des articles

------------------------------------------------------------------------

## Fonctionnalités de l'API

### Catégories

-   GET /categories
-   GET /categories/:id
-   POST /categories (admin uniquement)
-   PUT /categories/:id (admin uniquement)
-   DELETE /categories/:id (admin uniquement)

### Articles

-   GET /articles
    -   Paramètres de requête :
        -   page
        -   limit
        -   categoryId
        -   sort (exemple : -createdAt)
-   GET /articles/:id
-   POST /articles (admin uniquement)
-   PUT /articles/:id (admin uniquement)
-   DELETE /articles/:id (admin uniquement)

------------------------------------------------------------------------

## Base de données

Ce projet utilise SQLite via Prisma.

Le fichier de base de données est automatiquement créé lors du setup :

    prisma/dev.db

Aucun serveur de base de données externe n'est requis.

------------------------------------------------------------------------

## Scripts

Serveur de développement :

    npm run dev

Générer le client Prisma :

    npm run db:generate

Lancer les migrations :

    npm run db:migrate

Seed de la base :

    npm run db:seed

Installation complète :

    npm run setup

------------------------------------------------------------------------

## Structure du projet

    src/
      app.ts
      server.ts
      prisma.ts
      middlewares/
      modules/
        auth/
        categories/
        articles/
    prisma/
      schema.prisma
      seed.ts

------------------------------------------------------------------------

## Notes

-   Cette API est conçue à des fins pédagogiques.
-   Elle suit les bonnes pratiques d'authentification orientées mobile.
-   Les refresh tokens sont stockés hashés en base de données.
-   L'autorisation basée sur les rôles est appliquée via des
    middlewares.
