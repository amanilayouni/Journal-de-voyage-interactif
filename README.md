# Journal de voyage interactif

## 1. Pitch & User Stories

### Pitch

**Journal de voyage interactif** est une application mobile développée avec **React Native** et **Expo**. Elle permet de capturer des photos, d’y associer automatiquement une date et une position GPS, puis de les explorer sur une carte, dans un calendrier et dans une galerie filtrable.  
L’application inclut également un écran profil avec statistiques, un stockage local, un mode hors ligne avec outbox et une synchronisation avec une API mock.


### User Stories

- En tant qu’utilisateur, je veux prendre une photo depuis l’application.
- En tant qu’utilisateur, je veux associer automatiquement la date et la position GPS à la photo.
- En tant qu’utilisateur, je veux voir mes photos sur une carte.
- En tant qu’utilisateur, je veux filtrer mes photos par mot-clé et rayon géographique.
- En tant qu’utilisateur, je veux repérer dans un calendrier les jours où des photos ont été prises.
- En tant qu’utilisateur, je veux consulter des statistiques sur mon journal.
- En tant qu’utilisateur, je veux pouvoir utiliser l’application hors ligne puis synchroniser les données plus tard.

---

## 2. Stack & prérequis

### Stack technique

- React Native
- Expo
- React Navigation
- AsyncStorage
- Expo Camera
- Expo Location
- Expo File System
- React Native Maps
- React Native Calendars
- NetInfo
- JSON Server

### Pré-requis

- Node.js
- npm
- Expo Go sur téléphone
- Une connexion locale entre le téléphone et l’ordinateur pour tester l’API mock

---

## 3. Installation & exécution

### Installer les dépendances

```bash
npm install
```

### Lancer l’application

```bash
npx expo start -c
```

### Lancer l’API mock

```bash
npm run api
```

### Variables d’environnement

Créer un fichier `.env` à la racine du projet :

```env
EXPO_PUBLIC_API_URL=http://VOTRE_IP_LOCALE:3001
```

Exemple :

```env
EXPO_PUBLIC_API_URL=http://192.168.1.20:3001
```

### Remarque

Pour tester sur téléphone physique, le téléphone et la machine doivent être sur le même réseau Wi-Fi, et l’adresse IP renseignée dans `.env` doit être celle de l’ordinateur qui exécute JSON Server.

---

## 4. Architecture

### 4.1 Architecture générale

![Architecture générale](assets/architecture-generale.png)

### 4.2 Schéma de navigation

![Schéma de navigation](assets/navigation.png)

### 4.3 Choix d’architecture

Nous avons choisi une architecture en couches simples :

- `screens/` pour les écrans
- `components/` pour les composants réutilisables
- `services/` pour la logique technique et l’accès aux données
- `state/` pour l’état global via Context API
- `utils/` pour les fonctions pures et les helpers

Ce découpage suit les attentes du sujet, qui demande une séparation claire entre `services/`, `state/`, `screens/` et `components/`.

---

## 5. Modèle de données

Le sujet demande de documenter l’entité principale et ses attributs.

### 5.1 Entité principale : Photo

```js
{
  id: string,
  uri: string,
  title: string,
  note: string,
  takenAt: string,
  latitude: number | null,
  longitude: number | null,
  address: string
}
```

### 5.2 Entité technique : OutboxAction

```js
{
  outboxId: string,
  type: "create" | "update" | "delete",
  payload: object,
  createdAt: string
}
```

### 5.3 Signification

- **Photo** représente le souvenir principal manipulé dans l’application.
- **OutboxAction** représente une action faite hors ligne ou en attente de synchronisation.

---

## 6. Écrans et fonctionnalités livrées

Le projet impose la gestion de la caméra, de la localisation et de la carte, du calendrier, de la liste/galerie, du profil/statistiques, de la navigation, des services/API et du mode offline.

### 6.1 CameraScreen

- Capture de photo avec Expo Camera
- Prévisualisation avant sauvegarde
- Récupération de la date de prise
- Récupération de la position GPS
- Sauvegarde persistante de l’image via File System
- Validation du titre 
- Création d’un objet `Photo`

### 6.2 MapScreen

- Affichage des lieux sur une carte
- Regroupement des photos par position géographique
- Un appui sur un lieu affiche toutes les photos de cette localisation
- Modal avec aperçu des photos du lieu
- Accès au détail d’une photo

### 6.3 CalendarScreen

- Jours marqués si des photos sont présentes
- Sélection d’un jour
- Filtrage des photos par date
- Accès rapide à la liste filtrée

### 6.4 PhotosScreen

- `FlatList` des photos
- Filtres par :
  - date
  - mot-clé
  - rayon géographique
- Tri du plus récent au plus ancien


### 6.5 PhotoDetailScreen

- Affichage complet d’une photo
- Consultation des métadonnées
- Modification du titre et de la note
- Suppression de la photo

### 6.6 ProfileScreen

- Informations générales de l’application
- Statistiques :
  - nombre total de photos
  - nombre de lieux distincts
  - jour le plus actif

### 6.7 Navigation

- Bottom Tabs : **Caméra**, **Carte**, **Calendrier**, **Photos**, **Profil**
- Stack vers le détail photo avec transmission de paramètres
- Custom Drawer pour accéder rapidement aux sections

### 6.8 Checklist des fonctionnalités

- [x] Capture de photo
- [x] Prévisualisation
- [x] Date automatique
- [x] GPS automatique
- [x] Sauvegarde persistante de l’image
- [x] Stockage local AsyncStorage
- [x] Carte avec marqueurs
- [x] Regroupement des photos par localisation
- [x] Modal avec aperçu
- [x] Calendrier avec jours marqués
- [x] Galerie filtrable
- [x] Filtre par date
- [x] Filtre par mot-clé
- [x] Filtre par rayon géographique
- [x] Écran détail
- [x] Édition
- [x] Suppression
- [x] Profil / statistiques
- [x] API mock JSON Server
- [x] Retry API
- [x] Outbox offline
- [x] Synchronisation à la reconnexion

---

## 7. Sécurité & confidentialité

### Permissions

L’application demande les permissions suivantes :

- permission caméra
- permission localisation

### Données locales

Les photos et l’outbox sont stockées localement dans **AsyncStorage**.

### Fichiers image

Les images sont copiées dans le stockage persistant de l’application via **Expo File System**, afin d’éviter la disparition des fichiers temporaires.

### Variables d’environnement

L’URL de l’API mock est stockée dans le fichier `.env` :

```env
EXPO_PUBLIC_API_URL
```

### Validation

Validation simple côté client :

- titre obligatoire
- taille maximale du titre
- taille maximale de la note

---

## 8. Répartition des tâches

### Amani

**Partie principale :** navigation, galerie, calendrier, filtres  
**Fichiers :** `navigation/AppNavigator.js`, `components/CustomDrawer.js`, `screens/PhotosScreen.js`, `screens/CalendarScreen.js`, `components/PhotoCard.js`, `utils/filters.js`, `utils/formatters.js`

### Karam

**Partie principale :** caméra, géolocalisation, carte, détail photo  
**Fichiers :** `screens/CameraScreen.js`, `screens/MapScreen.js`, `screens/PhotoDetailScreen.js`, `services/locationService.js`, `utils/validators.js`

### Ryma

**Partie principale :** données, offline, synchronisation, profil, statistiques  
**Fichiers :** `state/PhotoContext.js`, `services/photoService.js`, `services/outboxService.js`, `services/syncService.js`, `services/api.js`, `services/statsService.js`, `screens/ProfileScreen.js`

---

## 9. Captures d’écran

![Capture 2](assets/permission%20camera%20page%20.jpg)
![Capture 1](assets/permission%20camera.jpg)
![Capture 3](assets/permission%20localisation.jpg)
![Capture 4](assets/camera.jpg)
![Capture 5](assets/custom%20drawer.png)
![Capture 6](assets/succes%20photo.png)
![Capture 6](assets/affichage%20photos%20sur%20la%20carte.png)
![Capture 6](assets/detail%20photo.png)
![Capture 6](assets/carte%20page.png)
![Capture 6](assets/calendrier.png)
![Capture 6](assets/photos-calendrier%20.png)
![Capture 6](assets/liste%20photos.png)
![Capture 6](assets/profil.png)

---

## 10. Bibliothèques utilisées et rôle

### React / React Native

Base de l’application, création des composants, hooks et interface utilisateur.

### Expo

Permet de développer rapidement et d’utiliser Expo Go.

### React Navigation

Utilisé pour les tabs, le stack et la navigation générale.

### Expo Camera

Utilisé dans `CameraScreen.js` pour capturer les photos.

### Expo Location

Utilisé dans `locationService.js` pour récupérer le GPS et l’adresse.

### Expo File System

Utilisé dans `CameraScreen.js` pour sauvegarder l’image dans un emplacement persistant.

### AsyncStorage

Utilisé dans `photoService.js` et `outboxService.js` pour le stockage local.

### React Native Maps

Utilisé dans `MapScreen.js` pour afficher les photos sur la carte.

### React Native Calendars

Utilisé dans `CalendarScreen.js` pour marquer les jours contenant des photos.

### NetInfo

Utilisé dans `PhotoContext.js` pour détecter le réseau et déclencher la synchronisation.

### JSON Server

Utilisé comme API REST mock pour tester la synchronisation.

---

## 11. Erreurs rencontrées et corrections

### Images qui disparaissaient

**Cause :** les URI de la caméra pointaient vers des fichiers temporaires.  
**Correction :** copie des images dans le stockage persistant avec Expo File System.

### Problème de regroupement sur la carte

**Cause :** regroupement initial par adresse, ce qui séparait les photos ayant la même position mais une adresse vide.  
**Correction :** regroupement par coordonnées, puis récupération d’une adresse connue si disponible.

### Warning `copyAsync` déprécié

**Cause :** API Expo File System legacy.  
**Correction :** usage de `expo-file-system/legacy`.

---

## 12. Limites connues

- pas d’authentification réelle
- pas de partage social
- API mock et non un backend réel

---

## 13. Suites possibles

- authentification utilisateur
- cloud storage
- partage social
- IA pour détecter des lieux et des objets

---

## 14. Conclusion

Ce projet nous a permis de mettre en œuvre des composants natifs, une navigation complète, un stockage local, un mode offline avec outbox, une synchronisation avec API mock, ainsi qu’une documentation structurée.  
Il répond au périmètre principal du TP guidé sur la caméra, la localisation, la carte, le calendrier, la galerie filtrable, le profil avec statistiques, les services/API et l’offline.
