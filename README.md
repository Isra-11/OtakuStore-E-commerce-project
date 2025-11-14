# OtakuStore

## Description du projet
OtakuStore est une application e-commerce dédiée aux produits liés à la culture otaku (figurines, mangas, accessoires…).  
L'application est développée en Angular 19, utilisant des composants standalone pour une architecture moderne.  
Elle propose un catalogue de produits, un panier, une wishlist, un système de checkout et un historique des commandes.

---

## Création du projet OtakuStore
```bash
ng new otakustore

##Options utilisées :

Style choisi : CSS

Routing : Oui (Yes)

Strict mode : Oui

# Installation des bibliothèques nécessaires
##Bootstrap :
npm install bootstrap

##Font Awesome (icônes) :
npm install @fortawesome/fontawesome-free

# Création des services personnalisés
##Service d’authentification :
ng generate service services/auth/auth

##Service du panier :
ng generate service services/cart/cart

##Service des produits :
ng generate service services/product/product

##Service wishlist :
ng generate service services/wishlist/wishlist

##Service des commandes :
ng generate service services/order/order

# Création des composants principaux
##Layouts

Header :
ng generate component layouts/header --standalone

Footer :
ng generate component layouts/footer --standalone

##Pages principales

Home :
ng generate component home --standalone

Login :
ng generate component auth/login --standalone

Register :
ng generate component auth/register --standalone

Product Catalogue :
ng generate component products/product-catalogue --standalone

Product Detail :
ng generate component products/product-detail --standalone

Cart :
ng generate component cart/cart --standalone

Checkout :
ng generate component checkout/checkout --standalone

Order Confirmation :
ng generate component checkout/order-confirmation --standalone


##Pages utilisateur
Profile :
ng generate component user/profile --standalone

Order History :
ng generate component user/order-history --standalone

Wishlist :
ng generate component user/wishlist --standalone

Address Book :
ng generate component user/address-book --standalone

##Composants partagés
Product List :
ng generate component products/product-list --standalone

Product Card :
ng generate component products/product-card --standalone

Button :
ng generate component shared/button --standalone


#Interfaces

Produit :
src/app/models/product.model.ts

Commande :
src/app/models/order.model.ts

Catégorie :
src/app/models/cartegory.model.ts

#Mock de données
Création d’un fichier mock pour les produits :
src/app/data/mock-data.ts

#Routing

Fichier src/app/app.routes.ts avec routes configurées pour toutes les pages et lazy-loading pour les composants standalone.

#Démarrer le projet
ng serve


