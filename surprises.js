// 🔑 Mot de passe : empreinte SHA-256 du mot de passe (le mot de passe lui-même n'apparaît pas).
// Pour le générer : https://emn178.github.io/online-tools/sha256.html
window.PASSWORD_SHA256 = "91756a3371ed9323cfcc9a538ad74049cee0a37653444b65c757288adda74f1d";

// 🛠️ Mode admin : empreinte SHA-256 du code qui débloque tout (taper le code dans le champ du code d'entrée).
window.ADMIN_SHA256 = "9a45271efef868a31ebbd528c407c678c33d8982871d92da3a766c1283c12f69";

// ♻️ Remise à zéro : change cette valeur (n'importe quel texte) pour effacer la progression (fenêtres ouvertes, jeux terminés)
// sur tous les appareils, à leur prochaine visite. Les codes d'entrée ne sont pas touchés.
window.RESET_VERSION = "2026-12-01-a";

// ⏳ Compte à rebours avant le 1er décembre 8h : mets true avant la mise en ligne (actif).
window.COUNTDOWN = true;

// 🔓 Test : true = toutes les fenêtres sont ouvertes, sans attendre leur date. Mets false avant la mise en ligne.
window.UNLOCK_ALL = false;

// ⏰ Ouverture : 1er décembre à 8h (heure locale). Chaque fenêtre se débloque à 8h le jour J.
window.OPEN_HOUR = 0;

// ✏️ Personnalise ici le contenu de chaque fenêtre.
// Champs possibles : title, message, image (URL ou chemin vers un fichier du dossier), link.
window.SURPRISES = {
  1: {
    title: "Grille complète !",
    message: "Tu connais notre histoire par cœur… Je t'aime.",
    // Mots croisés : row/col = case de départ (0 = première ligne/colonne), dir = "A" (horizontal) ou "D" (vertical)
    game: {
      type: "crossword",
      name: "Mots croisés",
      words: [
        { answer: "HONGKONG", clue: "Une ville où les gratte-ciel font du karaoké avec la baie, et dont le nom résonne deux fois comme un gong.", row: 1, col: 0, dir: "A" },
        { answer: "BOLOBOLO", clue: "Notre cantine du cœur : son nom bégaie, mais nos assiettes, elles, n'hésitent jamais.", row: 0, col: 1, dir: "D" },
        { answer: "BIBICHE", clue: "C'est toi quand je suis tout mielleux.", row: 4, col: 1, dir: "A" },
        { answer: "CHAPANDA", clue: "Notre QG à perles : on y entre pour « un seul », on en ressort toujours avec une paille pour deux.", row: 4, col: 5, dir: "D" },
        { answer: "LFI", clue: "Trois lettres qui me font lever les yeux au ciel à chaque débat télé.", row: 7, col: 3, dir: "D" },
        { answer: "HELENE", clue: "Celle sans qui je ne serais pas là. Son prénom se lit pareil à l'endroit et à l'envers… presque !", row: 3, col: 7, dir: "D" },
        { answer: "BOBIGNY", clue: "Là où tu as usé tes blouses… et ta carte Navigo.", row: 9, col: 0, dir: "A" },
        { answer: "HOKA", clue: "Dix kilomètres, deux dossards, des jambes en compote… et la marque de chaussures qui organisait tout ça.", row: 11, col: 2, dir: "A" },
      ],
    },
  },
  2: {
    title: "Bruges, notre Venise du Nord",
    message: "Les canaux, les briques rouges, et toi à côté de moi. Mon souvenir préféré.",
    image: "photos/jour2.jpg",
    // Devine la photo : la photo est floue, elle se précise à chaque mauvaise réponse (indices optionnels : hints: ["…"])
    game: {
      type: "guessPhoto",
      name: "Devine la photo",
      image: "photos/jour2.jpg",
      question: "Où avons-nous pris cette photo ?",
      reveal: "Bruges, Belgique",
      answers: ["bruges", "brugge", "brugges", "brujas"],
    },
  },
  3: {
    title: "Va voir sous ton oreiller !",
    message: "Ton cadeau t'attend sous ton oreiller. Un petit ange que j'y ai caché pour toi. 🤍",
    // Carte à gratter : texte du ticket gagnant (le cadeau est caché sous l'oreiller le jour J)
    game: {
      type: "scratchCard",
      name: "Carte à gratter",
      stub: "Pour Bibiche",
      prize: "Un Sonny Angel pour toi",
      detail: "Va voir sous ton oreiller…",
    },
  },
  4: {
    title: "On se connaît par cœur",
    message: "Tu as répondu aux 10 questions. Certaines réponses méritent un débat : ce soir, on en discute ?",
    // Qui de nous deux : 10 questions, elle répond « Toi », « Moi » ou « Nous deux » (pas de bonne réponse)
    game: {
      type: "whoOfUs",
      name: "Qui de nous deux ?",
      questions: [
        "Qui ferait semblant de dormir pour ne pas ouvrir au livreur ?",
        "Qui survivrait le moins longtemps sans son téléphone ?",
        "Qui remet un pot vide au frigo en espérant que personne ne verra ?",
        "Qui paniquerait le plus dans un film d'horreur ?",
        "Qui se perdrait dans un magasin de 20 m² ?",
        "Qui trouve les meilleures excuses bidon ?",
        "Qui est de plus mauvaise foi pendant une dispute ?",
        "Qui a le plus de mal à dire « pardon » en premier ?",
        "Qui est le plus romantique, vraiment ?",
        "Qui changerait le plus de vie pour l'autre, si on lui demandait ?",
      ],
    },
  },
  5: {
    title: "Puzzle terminé !",
    message: "Notre photo, remise en place pièce par pièce. 🤍",
    image: "photos/jour5.jpg",
    // Puzzle : la photo est découpée en 30 pièces (6 × 5) qu'elle remet en place
    game: {
      type: "puzzle",
      name: "Le puzzle",
      image: "photos/jour5.jpg",
      cols: 6,
      rows: 5,
    },
  },
  6: {
    title: "Bravo, tu parles saïgonnais !",
    message: "Tu as appris tes premiers mots de vietnamien, celui qu'on parle à Hô Chi Minh-Ville. Il est temps de les essayer sur moi. 🤍",
    // Mini cours : 8 mots et phrases (avec prononciation et astuce), puis un quiz. Vietnamien du Sud (Saïgon).
    game: {
      type: "viet",
      name: "Vietnamien de Saïgon",
      lessons: [
        { vi: "Xin chào", say: "xin chào", sound: "sin tchaô", fr: "Bonjour", note: "Pour dire bonjour à quelqu'un, on ajoute souvent « anh » (un homme) ou « chị » (une femme) : « Chào anh »." },
        { vi: "Dạ", say: "dạ", sound: "ya", fr: "Oui (poli)", note: "Au Sud, on dit « dạ » à la place de « vâng ». C'est aussi le « oui, je vous écoute » poli. Tu l'entendras partout à Saïgon." },
        { vi: "Cảm ơn", say: "cảm ơn", sound: "kam eun", fr: "Merci", note: "Au Sud, on entend plutôt « cám ơn ». Avec « anh » : « Cảm ơn anh »." },
        { vi: "Xin lỗi", say: "xin lỗi", sound: "sin lôï", fr: "Pardon, désolé", note: "Pour s'excuser, ou pour attirer l'attention d'un serveur poliment." },
        { vi: "Hông", say: "không", sound: "hômm", fr: "Non (parlé)", note: "Au Sud, « không » se prononce et s'écrit souvent « hông » à l'oral. Un « non » doux, très saïgonnais." },
        { vi: "Ngon quá!", say: "ngon quá", sound: "ngon ouâ", fr: "C'est trop bon !", note: "Le mot de la gourmande. Tu peux ajouter « trời » (« ngon quá trời ») pour dire délicieux à l'extrême." },
        { vi: "Em yêu anh", say: "em yêu anh", sound: "emm iêou aïn", fr: "Je t'aime", note: "Dit par une femme à un homme : « em » est elle, « anh » est lui. L'inverse : « Anh yêu em »." },
        { vi: "Cho em ly cà phê sữa đá", say: "cho em ly cà phê sữa đá", sound: "tcho emm li ka fé sua da", fr: "Un café glacé au lait, s'il vous plaît", note: "LA boisson de Saïgon : le café très serré, lait concentré sucré, sur glace. « Cho em » veut dire « donnez-moi », en parlant poliment." },
      ],
    },
  },
  7: {
    title: "Au bout du fil, c'est moi",
    message: "Tu as appelé la Hotline Amoureux. Elle est ouverte tous les jours, rappelle quand tu veux. 🤍",
    // Hotline Amoureux : 3 vocaux (compliment, déclaration, blague). Dépose les fichiers dans le dossier audio/.
    game: {
      type: "hotline",
      name: "Hotline Amoureux",
      menu: [
        { key: "1", label: "un compliment", audio: "audio/jour7-1.mp3" },
        { key: "2", label: "une déclaration", audio: "audio/jour7-2.mp3" },
        { key: "3", label: "une blague", audio: "audio/jour7-3.mp3" },
      ],
    },
  },
  8:  { title: "Jour 8", message: "Écris ton message ici." },
  9:  { title: "Jour 9", message: "Écris ton message ici." },
  10: { title: "Jour 10", message: "Écris ton message ici." },
  11: { title: "Jour 11", message: "Écris ton message ici." },
  12: { title: "Jour 12", message: "Écris ton message ici." },
  13: { title: "Jour 13", message: "Écris ton message ici." },
  14: { title: "Jour 14", message: "Écris ton message ici." },
  15: { title: "Jour 15", message: "Écris ton message ici." },
  16: { title: "Jour 16", message: "Écris ton message ici." },
  17: { title: "Jour 17", message: "Écris ton message ici." },
  18: { title: "Jour 18", message: "Écris ton message ici." },
  19: { title: "Jour 19", message: "Écris ton message ici." },
  20: { title: "Jour 20", message: "Écris ton message ici." },
  21: { title: "Jour 21", message: "Écris ton message ici." },
  22: { title: "Jour 22", message: "Écris ton message ici." },
  23: { title: "Jour 23", message: "Écris ton message ici." },
  24: { title: "Joyeux réveillon !", message: "La dernière surprise… 🎄" },
};
