# WebAgency

Site web vitrine pour une agence web proposant des services de création, design et référencement.

## 📋 Description

WebAgency est un site web one-page présentant les services et réalisations d'une agence web. Le site comprend une bannière avec slider, une section services, un portfolio interactif avec filtres, et un formulaire de contact intégré avec carte Google Maps.

## 🚀 Fonctionnalités

- **Slider automatique** : Bannière avec images en rotation
- **Navigation fluide** : Menu sticky avec ancres vers les sections
- **Portfolio interactif** : Galerie de projets avec filtres par catégorie (All works, Creative, Corporate, Portfolio)
- **Formulaire de contact** : Formulaire avec validation et intégration Google Maps
- **Design responsive** : Interface adaptée aux différents écrans

## 🛠️ Technologies utilisées

- **HTML5** : Structure sémantique
- **CSS3** : Styles et animations
- **JavaScript** : Interactivité et fonctionnalités dynamiques
- **Font Awesome** : Icônes

## 📁 Structure du projet

```
web-agency/
├── css/
│   └── style.css          # Feuille de styles principale
├── javascript/
│   ├── slide.js           # Gestion du slider
│   ├── portfolio.js       # Filtres du portfolio
│   ├── image.js           # Interactions des images
│   └── navbar.js          # Navigation (optionnel)
├── webagency_images/
│   ├── images/            # Images et ressources
│   └── ecrans/            # Captures d'écran
└── index.html             # Page principale
```

## 🎯 Installation

1. Clonez ou téléchargez le projet
2. Ouvrez `index.html` dans votre navigateur
3. Aucune dépendance n'est requise (Font Awesome chargé via CDN)

## 📝 Utilisation

Le site est prêt à l'emploi. Pour le modifier :

- **Styles** : Éditez `css/style.css`
- **Contenu** : Modifiez `index.html`
- **Fonctionnalités** : Ajustez les scripts dans `javascript/`

## ☁️ Déploiement (Netlify)

Le site est statique : aucune étape de build. La configuration se trouve dans `netlify.toml`.

1. Sur [app.netlify.com](https://app.netlify.com), cliquez sur **Add new site → Import an existing project**
2. Choisissez **GitHub** puis le dépôt `web-agency`
3. Branche à déployer : `main` — Build command : *(vide)* — Publish directory : `.`
4. Cliquez sur **Deploy**

Chaque `git push` sur `main` redéploie automatiquement le site.

Le formulaire de contact utilise **Netlify Forms** : les messages reçus apparaissent dans l'onglet **Forms** du tableau de bord Netlify (activer la détection des formulaires si nécessaire).

## 🌐 Sections du site

1. **Bannière** : Présentation principale avec slider
2. **Services** : UX Design, UI Design, SEO
3. **Portfolio** : Galerie de projets avec filtres
4. **Contact** : Formulaire et localisation

## 📧 Contact

**WebAgency SAS**  
25 rue d'Hauteville  
75010 Paris  
Tél : +33 1 23 45 67 78

## 📄 Licence

Projet réalisé par Nancy @2024

