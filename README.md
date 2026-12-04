# DECATHLON SMART — One Product, A Thousand Experiences

> **Challenge Nuit de l'Info 2026 — Decathlon Digital : La Description Produit Caméléon (Smart Description)**

Application e-commerce intelligente construite avec **React.js + Vite**, **Tailwind CSS**, **Framer Motion** et **Lucide React**, capable de transformer dynamiquement son architecture, ses couleurs, sa hiérarchie d'information, ses outils UX et son discours IA selon le produit sportif sélectionné et le profil de l'utilisateur.

## Liens

- **Application déployée :** https://decathlon-smart.vercel.app
- **Code source :** https://github.com/nawressmabrouk/decathlon-smart

> La version en ligne fonctionne en **Mode Démo** (sans clé Groq) : toutes les réponses IA sont générées localement à partir des fiches produit officielles, sans compte ni configuration.

---

## Aperçu du concept Caméléon

Un seul gabarit figé ne convient pas à tous les produits sportifs. L'interface **DECATHLON SMART** adapte intégralement l'expérience entre deux produits officiels opposés :

1. **Chaussettes de sport hautes RS 100 (`chaussettes.json`)** — *Mode Textile Essentiel* :
   - Palette claire, accueillante et colorée.
   - Mise en avant immédiate du **prix juste** (3,99 € le lot de 3 soit 1,33 €/paire), du confort coton (79 %) et de la **bouclette** anti-frottements.
   - Sélecteur de coloris interactif (noir, blanc, blanc ultra, noir fumé) mettant à jour la galerie photo officielle et la disponibilité SKU, sélecteur de pointure (`35/38`, `39/42`, `43/46`), quantité, empreinte climat (`1,45 kg CO2e`) et conseils de lavage.

2. **Vélo Gravel Van Rysel GRVL AF (`velo.json`)** — *Mode Cockpit Technique Haute Précision* :
   - Transformation complète vers un univers **dark navy technique** typé ingénierie et télémétrie.
   - Fiche technique structurée par onglets : Cadre Alu 6061 DB & Fourche Carbone, Transmission **SRAM Apex 1x12v** (40T / 11-44T), Freinage hydraulique Flatmount 160 mm, Roues Alu 6069 Tubeless Ready & Pneus Hutchinson Touareg 700x45 mm.
   - Matrice interactive de **géométrie et poids par taille (`XS` à `XXL`)**, disponibilité réelle en magasin issue des SKUs, prestations **Atelier Decathlon**, notice PDF officielle et pièces détachées officielles (`8551979`, `8363393`, `8486947`).

---

## Niveaux du défi implémentés

### Niveau 1 — Interface Caméléon Dynamique
- Changement de thème, de composants d'en-tête (`ProductHeader.jsx`), de section d'analyse (`CategoryDeepDive.jsx`) et de l'ordre des sections (`ProductPage.jsx`) selon la catégorie produit (`simple-textile` vs `technical-equipment`).
- Transitions animées via Framer Motion.

### Niveau 2 — Fonctionnalités UX Créatives
- **A. Smart Size Guide (`SizeGuide.jsx`)** :
  - *Chaussettes* : calcul par pointure EU ou longueur du pied en cm + préférence de chaussant.
  - *Vélo Gravel* : calcul par stature (`154–202 cm`), entrejambe et style de pilotage (appliquant la règle officielle Van Rysel entre deux tailles), avec affichage du cintre, potence, manivelles et poids correspondant.
- **B. Accessoires Recommandés (`AccessoryRecommendations.jsx`)** : recommandations adaptées par univers avec ajout direct au panier (étiquetées *Catalogue complémentaire illustratif*).
- **C. Seconde Vie (`SecondLife.jsx`)** : comparateur Neuf vs Reconditionné Grade A pour le vélo (économies € et CO2e évités) et explication transparente Éco-Cycle Textile pour les chaussettes.
- **D. Réparabilité (`Repairability.jsx`)** : indice de réparabilité, conseils d'entretien officiels, références officielles de pièces compatibles, garantie et pré-réservation de créneau Atelier.

### Niveau 3 — Accessibilité Inclusive (`AccessibilityPanel.jsx`)
- **Mode Lecture Simplifiée** (réduction des éléments décoratifs et espacement resserré).
- **Taille de texte ajustable** (Standard, Grand +12 %, Très grand +25 %).
- **Mode Contraste Élevé** (fond noir, texte blanc, bordures haute visibilité).
- **Navigation Clavier complète** (lien d'évitement *Aller au contenu*, focus visibles, flèches directionnelles dans la galerie).
- **Description Audio (Text-to-Speech)** via l'API Web Speech du navigateur avec réglage de vitesse (`0.9x`, `1x`, `1.2x`).

### Niveau 4 — SMART DESCRIPTION AI (`SmartDescriptionAI.jsx`)
- Adaptation dynamique selon 3 profils : **Débutant**, **Intermédiaire**, **Expert**.
- **4 modules IA** :
  1. Réécriture de la description produit adaptée au niveau.
  2. Lexique technique interactif vulgarisé selon le niveau.
  3. Analyse synthétique des avis clients par catégories (**Confort**, **Performance**, **Qualité**, **Durabilité**) appuyée sur les notes officielles (`4,76/5` et `4,46/5`).
  4. Coach Besoin Sportif évaluant l'adéquation et les contraintes réelles (ex: charge max 110 kg, suspension rigide, intensité faible).
- **Intégration Groq API sécurisée côté serveur** (`/api/ai` + middleware Vite local) : aucune clé API exposée côté frontend. En l'absence de `GROQ_API_KEY`, le **Demo Mode (Grounded Local AI)** prend automatiquement le relais avec des réponses réalistes strictement fidèles aux JSON.

---

## Commentaires sur la réalisation

### Choix techniques
- **React 18 + Vite** : rendu rapide, rechargement instantané en développement et build statique léger, idéal pour un hébergement Vercel.
- **Tailwind CSS** : chaque univers produit (textile clair / cockpit technique sombre) est un jeu de classes, ce qui rend le changement de thème « caméléon » simple et cohérent.
- **Framer Motion** pour les transitions entre univers, **Lucide React** pour les icônes.
- **Une source de données unique** : les deux fiches officielles (`chaussettes.json` et `velo.json`), très différentes, sont normalisées dans `src/data/products.json`. Les composants lisent tous le même format, et la catégorie (`simple-textile` / `technical-equipment`) pilote la mise en page.
- **Aucune base de données ni compte** : l'application est entièrement statique, à l'exception d'une fonction serverless `/api/ai`.
- **Accessibilité native du navigateur** : la description audio utilise l'API Web Speech, sans service externe.

### Usage de l'IA
- **Dans le produit :** le module SMART DESCRIPTION AI peut appeler l'API Groq (modèle `llama-3.3-70b-versatile`, température 0,25). Le prompt système impose un **ancrage strict** : l'IA ne doit utiliser que les données JSON officielles du produit et doit signaler quand une information n'est pas dans la fiche, au lieu de l'inventer.
- **Clé API protégée :** l'appel Groq se fait uniquement côté serveur (`api/ai.js` sur Vercel, et le même code `api/_aiLogic.js` branché comme middleware Vite en local). La clé n'est jamais envoyée au navigateur.
- **Mode Démo :** sans clé, ou si Groq échoue, l'application bascule automatiquement sur des réponses générées localement à partir des mêmes données officielles. La démo fonctionne donc toujours.
- **Pendant le développement :** Claude Code (Anthropic) a été utilisé pour la mise en ligne : initialisation du dépôt Git, puis diagnostic et correction du déploiement Vercel.

### Difficultés rencontrées
- **Deux produits aux structures de données très différentes** (un lot de chaussettes et un vélo avec géométrie par taille) : nous avons dû définir un format commun pour qu'une seule page puisse afficher les deux.
- **Empêcher l'IA d'inventer des caractéristiques** sur un produit technique (poids, transmission, tailles) : d'où les règles d'ancrage strict et le repli sur les données officielles.
- **Garder la clé API secrète** tout en ayant une IA fonctionnelle en local comme en production : résolu en partageant la même logique serveur entre Vite et Vercel.
- **Déploiement Vercel en 404** : `vite` n'était pas déclaré dans `package.json`, donc Vercel ne détectait pas le framework et servait le dossier `public/` au lieu de `dist/`. Corrigé en déclarant `vite` et en fixant `framework` et `outputDirectory` dans `vercel.json`.

---

## Structure du projet

```text
api/
  _aiLogic.js              # Logique serveur Groq + fallback sécurisé
  ai.js                    # Fonction Serverless Vercel (/api/ai)
src/
  components/
    AccessibilityPanel.jsx
    AccessoryRecommendations.jsx
    CartDrawer.jsx
    CategoryDeepDive.jsx
    Footer.jsx
    Hero.jsx
    Navbar.jsx
    ProductGallery.jsx
    ProductHeader.jsx
    ProductSelector.jsx
    Repairability.jsx
    SecondLife.jsx
    SizeGuide.jsx
    SmartDescriptionAI.jsx
  data/
    products.json          # Données normalisées extraites de chaussettes.json & velo.json
  hooks/
    useAccessibility.js
    useProductSelection.js
    useSpeech.js
  pages/
    Home.jsx
    ProductPage.jsx
  services/
    aiService.js           # Client /api/ai + Demo Mode local
  utils/
    formatters.js
    sizeRecommendation.js
  App.jsx
  index.css
  main.jsx
.env.example
vercel.json
vite.config.js
```

---

## Installation et exécution locale

### Prérequis
- **Node.js 18+** et **npm**

### Étapes
1. Installer les dépendances :
   ```bash
   npm install
   ```
2. (Optionnel) Activer l'IA Groq en direct :
   Copier `.env.example` vers `.env` et renseigner votre clé côté serveur :
   ```env
   GROQ_API_KEY=gsk_votre_cle_groq
   GROQ_MODEL=llama-3.3-70b-versatile
   ```
   *(Sans clé, l'application fonctionne intégralement en Demo Mode.)*
3. Lancer le serveur de développement :
   ```bash
   npm run dev
   ```
4. Compiler pour la production :
   ```bash
   npm run build
   ```

---

## Déploiement sur Vercel

1. Pousser le dépôt sur **GitHub**.
2. Importer le projet dans **Vercel**. Le framework (`vite`), la commande de build et le dossier de sortie (`dist`) sont fixés dans `vercel.json`, aucun réglage manuel n'est nécessaire.
3. Dans *Project Settings → Environment Variables*, ajouter optionnellement `GROQ_API_KEY` (sans préfixe `VITE_`, afin qu'elle reste strictement côté Serverless Function `api/ai.js`).
4. Déployer : le fichier `vercel.json` assure le routage de `/api/ai` et du frontend SPA.
