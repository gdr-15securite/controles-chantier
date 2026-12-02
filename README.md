# Contrôles hebdomadaires de chantier – GDR Cherpin

Application mobile pour remplir, signer et envoyer en PDF le contrôle hebdomadaire de chantier (désamiantage).
Elle s'installe sur l'écran d'accueil des téléphones, fonctionne sans réseau et partage l'historique avec toute l'équipe.

La mise en place prend environ 20 minutes, une seule fois :

1. Firebase (Google) : la base de données partagée et les comptes de l'équipe.
2. GitHub Pages : l'adresse web de l'application.
3. L'installation sur les téléphones.

---

## Étape 1 – Firebase : base de données et comptes

Firebase est gratuit à l'échelle d'une équipe (offre « Spark »). Aucune carte bancaire n'est demandée.

1. Allez sur **https://console.firebase.google.com** et connectez-vous avec un compte Google de l'entreprise.
2. **Créer un projet** et nommez-le par exemple `gdr-controles`. Google Analytics n'est pas utile, vous pouvez le désactiver.
3. **Activer la connexion par e-mail :**
   menu *Créer* (Build) → **Authentication** → *Commencer* → onglet *Sign-in method* → **Adresse e-mail/Mot de passe** → *Activer* → *Enregistrer*.
4. **Empêcher les inscriptions libres** (important) :
   Authentication → onglet *Paramètres* → *Actions des utilisateurs* → **décochez « Activer la création (inscription) »** → *Enregistrer*.
   Ainsi, seules les personnes que vous créez vous-même peuvent se connecter.
5. **Créer les comptes de l'équipe :**
   Authentication → onglet *Utilisateurs* → **Ajouter un utilisateur**. Saisissez l'e-mail et un mot de passe provisoire pour chaque personne.
   Chacun pourra changer son mot de passe avec « Mot de passe oublié ? » dans l'application.
6. **Créer la base de données :**
   menu *Créer* → **Firestore Database** → *Créer une base de données* → emplacement **europe-west9 (Paris)** ou **eur3 (Europe)** → *mode production* → *Créer*.
7. **Protéger la base :**
   Firestore → onglet **Règles**. Remplacez tout le contenu par celui du fichier `firestore.rules` de ce dossier, puis cliquez sur **Publier**.
8. **Récupérer la configuration :**
   ⚙️ *Paramètres du projet* → onglet *Général* → en bas, *Vos applications* → icône **Web `</>`** → donnez un nom (par ex. `controles`) → *Enregistrer l'application*.
   Firebase affiche un bloc `firebaseConfig = { apiKey: "...", authDomain: "...", ... }`.
9. Ouvrez le fichier **`config.js`** de ce dossier avec un éditeur de texte (Bloc-notes, TextEdit…). Recopiez chaque valeur entre les guillemets correspondants, puis enregistrez.

> Les valeurs de `config.js` ne sont pas des mots de passe : elles peuvent être publiques.
> La sécurité vient des comptes que vous créez et des règles de l'étape 7.

---

## Étape 2 – GitHub Pages : mettre l'application en ligne

1. Sur **https://github.com**, cliquez sur **New repository** (bouton vert « New »).
   - Nom : `controles-chantier`
   - Visibilité : **Public**. C'est nécessaire pour GitHub Pages gratuit. Seul le code est public : les contrôles restent dans Firebase, protégés par les comptes.
   - Cliquez sur *Create repository*.
2. Sur la page du dépôt, cliquez sur **uploading an existing file** (ou *Add file → Upload files*).
   Glissez **tout le contenu** de ce dossier (`index.html`, `config.js`, `sw.js`, `manifest.webmanifest`, et les dossiers `vendor`, `fonts`, `icons`), puis cliquez sur **Commit changes**.
   Ne glissez pas le dossier lui-même : `index.html` doit se trouver à la racine du dépôt.
3. Allez dans **Settings → Pages**. Sous *Build and deployment* :
   - Source : **Deploy from a branch**
   - Branche : **main**, dossier **/ (root)**
   - Cliquez sur **Save**.
4. Attendez 1 à 2 minutes. L'adresse s'affiche en haut de la page :
   **`https://VOTRE-NOM.github.io/controles-chantier/`**
5. De retour dans Firebase : Authentication → *Paramètres* → **Domaines autorisés** → *Ajouter un domaine* → `VOTRE-NOM.github.io`.

---

## Étape 3 – Installer sur les téléphones

Ouvrez l'adresse de l'étape 2 sur chaque téléphone, puis :

- **iPhone (Safari)** : bouton **Partager** → **Sur l'écran d'accueil** → *Ajouter*.
- **Android (Chrome)** : menu **⋮** → **Installer l'application** (ou *Ajouter à l'écran d'accueil*).

L'icône GDR Cherpin apparaît sur l'écran d'accueil. À la première ouverture, chacun se connecte avec le compte créé à l'étape 1.
Le téléphone garde ensuite la connexion.

---

## Utilisation

- **Sans réseau :** on peut remplir, signer et sauvegarder normalement. Les contrôles sont envoyés à l'équipe dès le retour du réseau. Seule la toute première connexion demande internet.
- **PDF :** sur téléphone, le bouton PDF ouvre le menu de partage avec le fichier déjà joint (Mail, Outlook, WhatsApp, Fichiers…).
- **Envoi groupé :** dans l'historique, touchez *Sélectionner*, cochez les contrôles, puis *Envoyer les PDF*.
- **Sauvegarde :** « Exporter l'historique » crée un fichier `.json` à conserver. « Importer une sauvegarde » le recharge.
- **Ajouter ou retirer quelqu'un :** Firebase → Authentication → Utilisateurs. Pour retirer une personne, désactivez ou supprimez son compte.

Si `config.js` reste vide, l'application fonctionne en **mode sans compte** : chaque téléphone garde ses propres contrôles, sans partage.

---

## Mettre à jour l'application

1. Remplacez les fichiers modifiés dans GitHub (*Add file → Upload files*).
2. Dans `sw.js`, augmentez le numéro de version (`gdr-controles-v1` → `gdr-controles-v2`).
3. Les téléphones reçoivent la nouvelle version à la prochaine ouverture avec du réseau.

## Limites de l'offre gratuite Firebase

- 1 Go de stockage, soit plusieurs milliers de contrôles signés.
- 50 000 lectures et 20 000 écritures par jour.

C'est largement suffisant pour une équipe. Le suivi se trouve dans Firebase → *Utilisation et facturation*.
