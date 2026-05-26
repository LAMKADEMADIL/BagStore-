# BagStore - Boutique en ligne de sacs

Application web moderne pour la vente de sacs scolaires, sacs de voyage, sacs de sport et sacs de travail.
Interface professionnelle avec support de 3 langues.

---

## Fonctionnalites

- Design responsive et professionnel
- 3 langues (arabe, anglais, francais)
- Affichage des produits avec filtre par categorie
- Panier d'achat (ajout, suppression, modification des quantites)
- Passation de commandes avec stockage local
- Authentification via Firebase
- Tableau de bord utilisateur (historique des commandes)
- Panneau d'administration (ajout de produits)
- Stockage local (localStorage) sans base de donnees
- Base de donnees Firebase prete pour connexion ulterieure

---

## Technologies utilisees

- Frontend: React 18 + Vite
- Authentification: Firebase Auth
- Base de donnees: Firestore (Firebase) - non active actuellement
- Stockage actuel: localStorage
- Design: CSS3 pur
- Polices: Cairo (arabe) + Inter (anglais/francais)

---

## Demarrage rapide

```bash
# 1. Installation des dependances
npm install

# 2. Lancement du serveur de developpement
npm run dev

# 3. Ouvrir le navigateur
# http://localhost:3000
```

---

## Structure du projet

```
BagStore/
├── src/
│   ├── pages/
│   │   ├── Home.jsx / Home.css
│   │   ├── Products.jsx / Products.css
│   │   ├── Cart.jsx / Cart.css
│   │   ├── Login.jsx / Login.css
│   │   ├── Dashboard.jsx / Dashboard.css
│   │   └── Admin.jsx / Admin.css
│   ├── lib/
│   │   ├── firebase.js
│   │   ├── AuthContext.jsx
│   │   ├── CartContext.jsx
│   │   ├── translations.js
│   │   └── mockData.js
│   ├── hooks/
│   │   └── useNavigate.js
│   ├── App.jsx
│   ├── App.css / index.css
│   └── main.jsx
├── index.html
├── vite.config.js
├── package.json
└── README.md
```

---

## Changement de langue

- Bouton de langue en haut a droite de l'ecran
- Support RTL pour l'arabe, LTR pour l'anglais et le francais
- Traduction complete de tous les elements de l'interface

---

## Panneau d'administration

Pour ajouter de nouveaux produits:
1. Creez un compte
2. Allez dans "Admin" dans le menu
3. Remplissez les informations du produit (nom, description, prix, categorie, image, stock)
4. Cliquez sur "Ajouter le produit" - sauvegarde automatique

---

## Systeme de commandes

1. Parcourez les produits
2. Ajoutez au panier
3. Allez dans le panier (icone)
4. Modifiez les quantites ou supprimez
5. Cliquez sur "Commander" (necessite une connexion)
6. Consultez vos commandes dans le tableau de bord

---

## Prochaines etapes

- Connexion a la base de donnees Firebase Firestore
- Systeme de paiement (Stripe/PayPal)
- Upload d'images (Firebase Storage)
- Recherche de produits
- Avis et commentaires
- Notifications de commandes
- Deploiement sur Vercel/Netlify

---

## Contact

**Auteur**: LAMKADEMADIL
**GitHub**: https://github.com/LAMKADEMADIL/BagStore-.git

---

## Licence

MIT - Utilisation libre pour tout usage.
