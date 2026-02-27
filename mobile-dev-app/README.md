# Mobile Dev App

Application mobile React Native développée avec Expo, connectée à une
API Express / TypeScript. Ce projet illustre une architecture mobile
moderne, scalable et prête pour un environnement professionnel.

------------------------------------------------------------------------

# Table des matières

1.  Présentation du projet
2.  Fonctionnalités
3.  Stack technique
4.  Architecture du projet
5.  Installation
6.  Configuration des environnements
7.  Lancement du projet
8.  Structure détaillée du code
9.  Authentification et gestion des tokens
10. Gestion des données serveur (React Query)
11. Navigation
12. Gestion des rôles et permissions
13. Gestion des erreurs
14. Performance et optimisation
15. Bonnes pratiques utilisées
16. Tests
17. Scripts disponibles
18. Ce qui rend cette application professionnelle

------------------------------------------------------------------------

# 1. Présentation du projet

Cette application mobile est une vitrine pédagogique démontrant :

-   Une authentification moderne basée sur access token + refresh token
-   Une architecture par features claire et évolutive
-   Une gestion robuste des appels réseau
-   Une navigation structurée et typée
-   Une séparation nette entre UI, logique métier et accès aux données
-   Une approche production-ready adaptée à des projets réels

------------------------------------------------------------------------

# 2. Fonctionnalités

## Authentification

-   Login sécurisé
-   Stockage sécurisé du refresh token
-   Access token conservé en mémoire
-   Silent refresh au démarrage
-   Retry automatique des requêtes après expiration du token
-   Logout complet avec invalidation

## Parcours utilisateur

-   Liste d'articles avec infinite scroll
-   Pull to refresh
-   Filtre par catégorie
-   Tri dynamique
-   Détail d'article

## Parcours administrateur

-   Accès conditionnel à l'onglet Admin
-   Création d'articles
-   Édition d'articles
-   Suppression avec confirmation
-   Mise à jour optimiste du cache

------------------------------------------------------------------------

# 3. Stack technique

-   React Native
-   Expo
-   TypeScript strict
-   React Navigation
-   TanStack Query (React Query)
-   Zustand (state global)
-   React Hook Form
-   Zod (validation)
-   Axios
-   react-native-paper
-   expo-secure-store

------------------------------------------------------------------------

# 4. Architecture du projet

Le projet est organisé par features.

src/ - api/ - config/ - features/ - auth/ - articles/ - categories/ -
navigation/ - screens/ - components/ - store/ - theme/ - ui/

Principe :

-   Les features contiennent leur logique métier.
-   Les composants UI sont réutilisables.
-   Les services API sont isolés.
-   Le state global est minimal et dédié à l'auth.

------------------------------------------------------------------------

# 5. Installation

## Prérequis

-   Node.js 18+
-   npm ou yarn
-   Expo CLI
-   API backend fonctionnelle

## Installation

``` bash
git clone <repo>
cd mobile-dev-app
npm install
```

------------------------------------------------------------------------

# 6. Configuration des environnements

Créer un fichier `.env` à la racine :

    EXPO_PUBLIC_API_URL=http://localhost:3000

Le système gère automatiquement : - URL personnalisée via .env -
Détection IP locale Expo - Fallback localhost / 10.0.2.2

------------------------------------------------------------------------

# 7. Lancement du projet

``` bash
npx expo start
```

Nettoyer le cache :

``` bash
npx expo start -c
```

------------------------------------------------------------------------

# 8. Structure détaillée

## api/

Contient : - apiClient (axios configuré) - interceptors - gestion du
refresh automatique

## store/

Zustand pour : - user - accessToken - bootstrap state

Les données serveur ne sont pas stockées ici (React Query gère le
cache).

## features/

Chaque feature contient : - hooks - appels API - types - composants
spécifiques

------------------------------------------------------------------------

# 9. Authentification et gestion des tokens

Architecture sécurisée mobile :

-   accessToken en mémoire uniquement
-   refreshToken dans SecureStore
-   rotation du refresh token
-   mutex pour éviter plusieurs refresh simultanés
-   retry automatique sur 401
-   logout si refresh échoue

Cette architecture est adaptée aux contraintes mobiles (pas de cookies
httpOnly).

------------------------------------------------------------------------

# 10. Gestion des données serveur

React Query permet :

-   cache intelligent
-   pagination infinie
-   invalidation automatique
-   refetch conditionnel
-   optimistic updates

Avantages : - Moins de duplication de state - Moins de bugs de
synchronisation - Code plus simple

------------------------------------------------------------------------

# 11. Navigation

Structure :

RootStack - Login - App

AppTabs - Articles (stack) - Categories - Admin (conditionnel) - Profile

ArticlesStack - ArticlesList - ArticleDetails

Navigation entièrement typée en TypeScript.

------------------------------------------------------------------------

# 12. Gestion des rôles

Le rôle utilisateur est stocké dans le store.

Affichage conditionnel : - Onglet Admin visible uniquement si role ===
ADMIN - Boutons Edit/Delete visibles uniquement pour ADMIN

------------------------------------------------------------------------

# 13. Gestion des erreurs

Centralisée via : - ErrorState - EmptyState - Toast provider -
Interceptors axios

------------------------------------------------------------------------

# 14. Performance

Optimisations :

-   FlatList optimisée
-   Infinite scroll
-   Skeleton loaders
-   Optimistic delete
-   Paramètres windowSize et initialNumToRender

------------------------------------------------------------------------

# 15. Bonnes pratiques utilisées

-   TypeScript strict
-   Hooks isolés
-   Services API séparés
-   Architecture feature-based
-   Pas de duplication de state serveur
-   Règles ESLint strictes
-   Utilisation de ?? plutôt que \|\|

------------------------------------------------------------------------

# 16. Tests

Tests recommandés sur :

-   token manager
-   refresh logic
-   validation Zod
-   cache update logic

------------------------------------------------------------------------

# 17. Scripts disponibles

``` bash
npm start
npm run lint
npm run typecheck
```

------------------------------------------------------------------------

# 18. Ce qui rend cette application professionnelle

Une application mobile professionnelle repose sur :

1.  Une architecture claire et évolutive
2.  Une sécurité adaptée au mobile
3.  Une gestion robuste des erreurs
4.  Une performance optimisée
5.  Une séparation stricte des responsabilités
6.  Une base testable et maintenable

Ce projet respecte ces principes et constitue une base solide pour une
application réelle en production.
