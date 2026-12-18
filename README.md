# Portfolio — Fifamè Henriette ALOWAKINNOU

Site vitrine statique (HTML, CSS, JavaScript) : https://alowakinnoufifamehenriette.github.io/

## Structure

```
index.html            Page principale
style.css             Styles
script.js             Menu, filtres, animations, formulaire
404.html              Page d'erreur
robots.txt            Consignes pour les moteurs de recherche
sitemap.xml           Plan du site
site.webmanifest      Métadonnées d'application
favicon.ico           Icône du site
assets/               Image de partage (og-image.jpg) et icônes
images/               Photos et certificats
```

## Fonctionnalités

- Attestations, aventures et actions de terrain en **cartes qui défilent** (flèches, glissé à la souris ou au doigt, clavier ← →, compteur et barre de progression).
- **Agrandissement des photos** au clic, avec navigation entre les photos d'un même groupe (Échap pour fermer).
- Barre de progression de lecture et bouton « retour en haut ».
- Pour ajouter une carte : copier une carte existante dans le même bloc de `index.html` ; le carrousel s'adapte tout seul.

## Déploiement sur GitHub Pages

1. Le dépôt doit s'appeler `alowakinnoufifamehenriette.github.io`.
2. Placer **le contenu** de ce dossier à la **racine** du dépôt (`index.html` doit être au même niveau que `README.md`, pas dans un sous-dossier).
3. Dans *Settings → Pages*, choisir la branche `main` et le dossier `/ (root)`.
4. Attendre 1 à 2 minutes, puis ouvrir https://alowakinnoufifamehenriette.github.io/

## Avec un nom de domaine personnalisé

Remplacer `https://alowakinnoufifamehenriette.github.io/` par la nouvelle adresse dans : `index.html` (balises `canonical`, `og:url`, `og:image`, `twitter:image`, JSON-LD), `robots.txt` et `sitemap.xml`.

## Vérifier l'aperçu de partage

Après publication, tester l'adresse sur :
- LinkedIn : https://www.linkedin.com/post-inspector/
- Facebook : https://developers.facebook.com/tools/debug/

Ces outils permettent aussi de vider le cache si l'image de partage est modifiée. WhatsApp garde un cache : si l'aperçu ne change pas, ajouter `?v=2` à la fin du lien.

## Ajouter ou modifier une photo

Déposer le fichier dans `images/` (format JPG, 1600 px maximum, nom en minuscules sans espaces ni accents), puis l'appeler dans `index.html`.

## Défilé horizontal (attestations)
Le bloc « Certificats & Attestations » utilise l'attribut `data-defile` : le défilement vertical fait avancer les cartes le long d'une courbe numérotée (sur mobile : balayage au doigt). Pour ajouter une attestation : copier une carte dans le bloc.

## Projets
Les projets 1 à 5 sont empilés (la carte suivante glisse par-dessus). À partir du 6e, la grille en deux colonnes d'origine est conservée.
