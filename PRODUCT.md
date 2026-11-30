# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Une seule destinataire : la copine de l'auteur (surnom « Bibiche »). Elle ouvre une case par jour, du 1er au 24 décembre, surtout sur son téléphone ; une version ordinateur est souhaitée si possible. L'auteur (son copain) fournit les textes, les photos et la liste des surprises, jour par jour.

## Product Purpose

Un calendrier de l'Avent numérique de 24 cases offert en cadeau intime, pas un objet de marque : chaque case doit donner l'impression d'avoir été pensée pour elle. Réussi quand il devient un petit rituel quotidien, tendre et élégant, qui lui donne envie d'y revenir chaque matin.

## Positioning

Fait à la main par quelqu'un qui la connaît : chaque case mêle une scène de Paris en hiver et un contenu qui renvoie à leur histoire commune (lieux, restaurants, surnoms, souvenirs). Aucun calendrier du commerce ne peut reproduire ce contenu.

## Operating Context

- Accès protégé par mot de passe, précédé d'un compte à rebours jusqu'au 1er décembre à minuit (heure locale).
- Une case se débloque chaque jour à minuit, automatiquement selon la date ; les cases futures restent visibles mais fermées.
- Consultée surtout sur téléphone, à la verticale ; ouverte une fois par jour, souvent brièvement.
- Planning : façade et cases 1 à 7 prêtes avant le 1er décembre ; cases 8 à 24 livrées au fil de l'eau, chacune avant son jour.
- Site statique (HTML, CSS, JavaScript sans framework). Aperçu actuel publié en Artifact claude.ai ; hébergement final à décider (GitHub Pages ou équivalent).

## Capabilities and Constraints

- 24 cases ouvertes jour après jour (à conserver).
- Mot de passe et compte à rebours (à conserver).
- Chaque case ouverte montre une scène de Paris en hiver et un contenu pour elle : mot doux, souvenir, photo de nous deux, petit défi ou bon à échanger (un dîner, une balade, un week-end).
- Case du 24 : la plus spéciale, plus grande ou plus travaillée que les autres, avec la surprise finale.
- Scènes envisagées derrière les fenêtres : vitrines animées des grands magasins, boîte de chocolats, chocolat chaud en terrasse chauffée, marrons chauds, quais de Seine sous la neige, bouquiniste, carrousel illuminé, bouche de métro Guimard, bûche de Noël.
- Trois mini-jeux existants, mécanique et contenus à conserver : mots croisés (jour 1), photo floutée de Bruges à deviner (jour 2), carte à gratter « invitation au restaurant » (jour 3).
- Bouton « Rejouer » pour refaire le défi d'un jour déjà ouvert (à conserver).
- Un léger tintement à l'ouverture d'une fenêtre, actif d'office (il joue au premier toucher, comme les navigateurs l'exigent).
- Contenu par jour dans `surprises.js` ; les jours 4 à 24 restent à écrire.
- Progression mémorisée dans le navigateur (localStorage).
- Publication : scripts externes uniquement depuis cdnjs, jsDelivr ou unpkg ; polices depuis Google Fonts ; aucune image externe (fichiers livrés avec le site ou data URI).
- Pas de génération d'image disponible pour construire le site.

## Brand Commitments

Brief de l'auteur (29 novembre 2026), contraignant :

- Concept : la façade d'un immeuble haussmannien, un soir de décembre ; chaque jour, une fenêtre s'allume et laisse voir une petite scène de Paris en hiver. « Chaque jour, une fenêtre s'allume sur les toits de Paris et laisse entrevoir un petit moment de douceur hivernale. »
- L'heure : la fin d'après-midi en hiver, quand la nuit tombe vers 17h, que les vitrines s'allument et que la buée couvre les vitres des cafés.
- L'émotion : la douceur, la complicité, le plaisir de découvrir quelque chose chaque jour. Chic sans être froid, nostalgique sans tomber dans le kitsch.
- Mots-clés : feutré, lumineux, gourmand, élégant, intime, nostalgique.
- Références : les vitrines de Noël des grands magasins, les illustrations de livres pour enfants d'autrefois, les boîtes de chocolatiers et de pâtissiers parisiens.
- Palette et rôles : bleu nuit profond (fond, ciel d'hiver au-dessus des toits en zinc) ; crème et ivoire (façade et papier : pierre de taille, papier de pâtisserie) ; or patiné (lumières, numéros, détails : réverbères, dorures, guirlandes) ; bordeaux (accents, rubans : velours, auvents de brasserie) ; rose poudré et vert sapin en touches ponctuelles (boîte de macarons, petit sapin sur un balcon).
- Typographie : une serif élégante pour les titres, dans l'esprit des enseignes de grands magasins ou des menus de brasserie ; numéros des jours façon plaques émaillées ou calligraphiés ; texte courant dans une sans-serif fine et lisible sur mobile.
- Textures : papier épais légèrement grainé, feuille d'or, rubans de satin, buée sur une vitre, flocons discrets.
- Illustration : un trait fin et des aplats doux, un peu de grain. Pas de 3D brillante ni de photos de banque d'images.
- Animations lentes et délicates : un volet qui s'ouvre doucement, une lumière chaude qui s'allume derrière la fenêtre ouverte, une neige légère en fond, un léger tintement à l'ouverture.
- Direction visuelle du 29 novembre (la plus récente, elle remplace la façade haussmannienne et la nuit bleue) : une seule devanture de boulangerie de Noël peinte à la gouache, brique rose et rouge chaud, vitrines éclairées, lumières floues, rouges-gorges, comme l'illustration « Claus & Claus Bakery » fournie. Les 24 friandises sont dans les vitrines. « Tout est trop linéaire » : jamais de trait fin ni de grille rigide.
- Décorations de Noël bien présentes (demande du 29 novembre, après la première version jugée « trop simple, trop fade ») : guirlandes, lumières, couleur, un Père Noël et des petits lutins. Ils sont dessinés au trait fin, comme dans les livres illustrés d'autrefois, jamais en cartoon criard.
- À éviter : un rendu générique ou « carte de vœux d'entreprise » ; le rouge et vert criards ; tout rendu enfantin façon dessin animé ou clip-art ; un immeuble fade ou sage, sans lumière.
- Surnom de la destinataire : « Bibiche ». Français, tutoiement, ton tendre et complice.

## Evidence on Hand

- `photos/jour2.jpg` : selfie du couple à Bruges.
- `photos/jour3-toque.jpg` : montage de l'auteur en chef (toque, moustache, bulle « Oui chef ! »).
- Devinettes et messages dans `surprises.js`.
- Souvenirs et lieux déjà confiés, utilisables dans les scènes : Hong Kong (destination préférée), Bolo Bolo (restaurant préféré), Cha Panda (bar à bubble tea habituel), la course de 10 km Hoka faite ensemble, Bruges, Bobigny (ses années de fac de médecine).
- À compléter par l'auteur : ses goûts et leurs lieux à Paris (un café, une rue, un plat, un objet). Ne rien inventer en attendant : ni souvenir, ni lieu, ni fait sur le couple.

## Product Principles

1. Chaque matin est un rituel : ouvrir la case du jour est un moment, pas un clic.
2. L'intime passe avant le décor : les souvenirs du couple sont le contenu, le décor les met en scène.
3. Pensé d'abord pour le téléphone, à la verticale ; généreux sur grand écran.
4. Jamais bloquant : le défi du jour se termine toujours et peut se rejouer.
5. La dernière case est un aboutissement : le 24 décembre se distingue de toutes les autres.

## Accessibility & Inclusion

Respecter le réglage « réduire les animations » ; textes lisibles sur téléphone ; cibles tactiles confortables ; pouvoir couper le tintement.
