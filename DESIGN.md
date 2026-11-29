# Design — Maison des Surprises

Une devanture de boulangerie de Noël peinte à la gouache (références du 29 novembre 2026). Les 24 friandises sont posées sur des étagères dans les deux grandes vitrines ; une friandise par jour. Mode : Experience, mobile d'abord.

## Composition
Une seule illustration en SVG (400 × 560) : enseigne « Maison des Surprises » sous une guirlande et un grand nœud, deux vitrines voûtées éclairées (12 friandises chacune), porte à couronne « OPEN » au centre, soubassement bordeaux, neige et chemin pavé rose, ardoise « Une friandise par jour », sapin décoré, rouges-gorges, branche avec lumières floues à gauche. Les friandises sont des boutons posés par-dessus, alignés en pourcentage.

## Couleurs
Brique et rose poudré (mur flou `#d99a8e`), rouge chaud de la façade `#e2324a` → `#b01631`, bordeaux `#a3182a`, vitrine ambre `#ffe0a8` → `#f29458`, neige `#fff`, vert sapin `#2f6a45`, or `#e6b350`.

## Typographie
Yellowtail (enseigne, indice), Old Standard TT (titres), Josefin Sans (numéros), Figtree (texte, 16 px minimum).

## Rendu « peint »
Pas de contours : aplats doux, reflets blancs, filtre SVG `#paint` (bords ondulés + coups de pinceau, sur la devanture) et `#hand` (sur chaque friandise). Grain de papier léger sur tout l'écran.

## États d'une friandise
- Pas encore : derrière la buée, floue et délavée.
- Du jour : halo qui respire, elle sautille doucement.
- Ouverte : se soulève avec un tintement, puis zoom vers la lettre ou le jeu.
- Déjà vue : étincelle dorée et halo.
- Le 24 : le sapin en gâteau, plus grand, étoile dorée.

## Mouvement
Lent : neige, lumières qui scintillent, friandise du jour, zoom (View Transition). Tintement synthétisé, coupable. « Réduire les animations » respecté.
