export type ServiceSlug =
  | "faux-plafonds"
  | "cloisons-doublages"
  | "staff-corniches"
  | "eclairage-integre"
  | "decoration-interieure"
  | "enduits-peinture";

export type Service = {
  slug: ServiceSlug;
  title: string;
  short: string;
  intro: string;
  features: string[];
  benefits: { title: string; text: string }[];
  ideal: string[];
  /** Photo d'illustration (public/) */
  image?: string;
};

export const SERVICES: Service[] = [
  {
    slug: "faux-plafonds",
    title: "Faux plafonds",
    short:
      "Plafonds suspendus en plaque de plâtre, plats ou à caissons, adaptés aux salons, chambres, bureaux et commerces.",
    intro:
      "Le faux plafond transforme une pièce : il masque les gaines, corrige les défauts, améliore l'acoustique et accueille un éclairage sur mesure. Nous concevons des plafonds plats, à caissons ou à plusieurs niveaux, toujours alignés au millimètre.",
    features: ["Plafonds à caissons et à niveaux", "Gorges lumineuses LED", "Spots encastrés", "Plaques hydrofuges pour pièces humides"],
    benefits: [
      { title: "Esthétique", text: "Des volumes redessinés et des lignes parfaitement nettes." },
      { title: "Technique", text: "Câbles, gaines et climatisation dissimulés proprement." },
      { title: "Confort", text: "Meilleure isolation thermique et acoustique." },
    ],
    ideal: ["Salons", "Chambres", "Bureaux", "Commerces", "Hôtels"],
    image: "/realisations/plafond_02.jpg",
  },
  {
    slug: "cloisons-doublages",
    title: "Cloisons & doublages",
    short:
      "Cloisons en plaque de plâtre pour créer ou redistribuer des espaces rapidement, sans gros œuvre.",
    intro:
      "Besoin d'une chambre en plus, d'un bureau fermé ou d'un open space cloisonné ? Les cloisons sur ossature métallique permettent de redistribuer vos espaces vite, proprement et sans travaux lourds.",
    features: ["Cloisons de séparation", "Doublage de murs", "Isolation phonique et thermique", "Intégration de portes et passages"],
    benefits: [
      { title: "Rapidité", text: "Pose sèche, sans temps de séchage du maçonné." },
      { title: "Modularité", text: "Des espaces qui évoluent avec vos besoins." },
      { title: "Isolation", text: "Laine minérale intégrée pour le calme et la fraîcheur." },
    ],
    ideal: ["Open spaces", "Appartements", "Boutiques", "Cliniques"],
    image: "/realisations/plafond_11.jpg",
  },
  {
    slug: "staff-corniches",
    title: "Staff & corniches",
    short:
      "Moulures, corniches, rosaces et éléments décoratifs pour donner du caractère à vos plafonds et murs.",
    intro:
      "Le staff apporte la touche d'élégance qui fait la différence : corniches, moulures, rosaces et habillages de poutres, posés et raccordés avec soin pour un rendu classique ou contemporain.",
    features: ["Corniches et moulures", "Rosaces décoratives", "Habillage de poutres", "Pièces sur mesure"],
    benefits: [
      { title: "Caractère", text: "Une signature décorative qui valorise la pièce." },
      { title: "Finition", text: "Raccords invisibles et angles parfaitement repris." },
      { title: "Durabilité", text: "Matériaux stables, adaptés au climat local." },
    ],
    ideal: ["Salles à manger", "Salons", "Halls d'entrée", "Restaurants"],
    image: "/realisations/plafond_14.jpg",
  },
  {
    slug: "eclairage-integre",
    title: "Éclairage intégré",
    short:
      "Intégration des spots, rubans LED et luminaires directement dans les ouvrages en plâtre pour une ambiance sur mesure.",
    intro:
      "La lumière fait partie de l'ouvrage. Nous prévoyons dès la conception les réservations pour spots, gorges LED et luminaires, afin d'obtenir une ambiance douce, homogène et sans câbles apparents.",
    features: ["Rubans LED en gorge", "Spots et downlights", "Mise en valeur d'éléments", "Scénarios d'ambiance"],
    benefits: [
      { title: "Ambiance", text: "Une lumière indirecte, chaleureuse et maîtrisée." },
      { title: "Économie", text: "LED basse consommation, longue durée de vie." },
      { title: "Intégration", text: "Aucun câble visible, tout est encastré." },
    ],
    ideal: ["Salons", "Chambres", "Vitrines", "Réceptions"],
    image: "/realisations/plafond_20.jpg",
  },
  {
    slug: "decoration-interieure",
    title: "Décoration intérieure",
    short:
      "Niches murales, meubles TV en plâtre, têtes de lit, habillages et agencements décoratifs.",
    intro:
      "Nous créons des éléments décoratifs intégrés à l'architecture : meubles TV, niches éclairées, têtes de lit, habillages muraux. Des pièces uniques, pensées pour votre intérieur.",
    features: ["Niches et étagères intégrées", "Meubles TV et têtes de lit", "Habillages muraux", "Conseil en aménagement"],
    benefits: [
      { title: "Sur mesure", text: "Chaque élément est dessiné pour votre espace." },
      { title: "Rangement", text: "Des niches utiles qui libèrent la pièce." },
      { title: "Cohérence", text: "Un style homogène, du plafond aux murs." },
    ],
    ideal: ["Salons", "Chambres", "Bureaux de direction", "Hôtels"],
    image: "/realisations/plafond_10.jpg",
  },
  {
    slug: "enduits-peinture",
    title: "Enduits & peinture",
    short: "Bandes, enduits, ponçage et mise en peinture pour une finition prête à vivre.",
    intro:
      "La qualité d'un ouvrage en plâtre se juge à sa finition. Bandes, enduits, ponçage et peinture : nous livrons des surfaces lisses, sans joints visibles, prêtes à vivre.",
    features: ["Bandes et joints", "Enduits de finition", "Ponçage soigné", "Peinture intérieure"],
    benefits: [
      { title: "Lisse", text: "Des surfaces uniformes, même en lumière rasante." },
      { title: "Clé en main", text: "Vous emménagez sans autre intervention." },
      { title: "Propreté", text: "Ponçage et nettoyage maîtrisés." },
    ],
    ideal: ["Neuf", "Rénovation", "Bureaux", "Logements"],
    image: "/realisations/plafond_01.jpg",
  },
];

export type ProjectCat = "plafond" | "cloison" | "deco";

export const CATEGORIES: { key: ProjectCat | "all"; label: string }[] = [
  { key: "all", label: "Tout" },
  { key: "plafond", label: "Faux plafonds" },
  { key: "cloison", label: "Cloisons" },
  { key: "deco", label: "Décoration" },
];

export type Project = {
  slug: string;
  title: string;
  cat: ProjectCat;
  label: string;
  city: "Douala" | "Yaoundé";
  type: string;
  summary: string;
  scope: string[];
  service: ServiceSlug;
  tone: "warm" | "sand" | "night";
  /** Photo réelle (public/). À défaut, une illustration est générée. */
  image?: string;
};

export const PROJECTS: Project[] = [
  {
    slug: "salon-caisson-led",
    title: "Salon — plafond à caisson LED",
    cat: "plafond",
    label: "Faux plafond",
    city: "Douala",
    type: "Résidence privée",
    summary:
      "Création d'un caisson central avec gorge lumineuse périphérique et spots encastrés pour structurer un grand séjour.",
    scope: ["Ossature et plaques BA13", "Gorge LED périphérique", "8 spots encastrés", "Enduits et peinture"],
    service: "faux-plafonds",
    tone: "warm",
    image: "/realisations/plafond_02.jpg",
  },
  {
    slug: "meuble-tv-niches",
    title: "Meuble TV et niches intégrées",
    cat: "deco",
    label: "Décoration",
    city: "Yaoundé",
    type: "Appartement",
    summary:
      "Mur TV en plâtre avec niches éclairées et rangements intégrés, en continuité avec le plafond.",
    scope: ["Structure du meuble TV", "Niches éclairées LED", "Passage de câbles masqué", "Finition peinture"],
    service: "decoration-interieure",
    tone: "night",
    image: "/realisations/plafond_10.jpg",
  },
  {
    slug: "open-space-cloisonnement",
    title: "Bureaux — cloisonnement d'open space",
    cat: "cloison",
    label: "Cloisons",
    city: "Douala",
    type: "Bureaux",
    summary:
      "Redistribution d'un plateau en bureaux fermés et salle de réunion, avec cloisons vitrées pour garder la lumière naturelle.",
    scope: ["Cloisons vitrées sur ossature", "Cloisons plâtre isolées", "Intégration des portes", "Bandes et enduits"],
    service: "cloisons-doublages",
    tone: "sand",
    image: "/realisations/plafond_11.jpg",
  },
  {
    slug: "chambre-deux-niveaux",
    title: "Chambre — tête de lit et éclairage LED",
    cat: "plafond",
    label: "Faux plafond",
    city: "Yaoundé",
    type: "Villa",
    summary:
      "Habillage mural derrière le lit et gorge LED en plafond pour une lumière indirecte et une atmosphère apaisante.",
    scope: ["Habillage tête de lit", "Gorge LED blanc chaud", "Appliques intégrées", "Peinture mate"],
    service: "eclairage-integre",
    tone: "warm",
    image: "/realisations/plafond_20.jpg",
  },
  {
    slug: "corniches-rosace",
    title: "Plafond à caissons et corniches LED",
    cat: "plafond",
    label: "Faux plafond",
    city: "Douala",
    type: "Résidence privée",
    summary:
      "Plafond à caissons superposés avec corniches lumineuses LED et rosace centrale pour mettre en valeur le lustre.",
    scope: ["Caissons à plusieurs niveaux", "Corniches LED", "Rosace centrale", "Mise en peinture"],
    service: "staff-corniches",
    tone: "sand",
    image: "/realisations/plafond_14.jpg",
  },
  {
    slug: "commerce-doublage",
    title: "Commerce — doublage et habillage",
    cat: "cloison",
    label: "Cloisons",
    city: "Yaoundé",
    type: "Boutique",
    summary:
      "Doublage des murs et habillage de la vitrine pour un espace de vente net et lumineux.",
    scope: ["Doublage des murs", "Habillage de poteaux", "Éclairage vitrine", "Finitions"],
    service: "cloisons-doublages",
    tone: "night",
    image: "/realisations/bibliotheque-caisson-spots.jpg",
  },
];

export const STEPS = [
  { title: "Prise de contact", text: "Vous nous décrivez votre besoin par téléphone, WhatsApp ou via le formulaire." },
  { title: "Visite & mesures", text: "Nous passons sur place pour prendre les mesures et comprendre vos attentes." },
  { title: "Devis & design", text: "Vous recevez un devis détaillé et une proposition de design à valider." },
  { title: "Réalisation", text: "Pose, finitions, nettoyage du chantier et réception des travaux avec vous." },
];

export const VALUES = [
  { title: "Précision", text: "Des lignes droites, des angles nets, des joints invisibles." },
  { title: "Transparence", text: "Un devis détaillé, sans frais cachés." },
  { title: "Fiabilité", text: "Un planning annoncé et suivi." },
  { title: "Créativité", text: "Des propositions adaptées à votre style." },
];

export const STRENGTHS = [
  "Devis détaillé et gratuit",
  "Délais annoncés et respectés",
  "Finitions soignées",
  "Chantier propre et rangé",
];

export const FAQS = [
  { q: "Le devis est-il vraiment gratuit ?", a: "Oui. Après une visite et la prise de mesures, nous vous remettons un devis détaillé, sans engagement." },
  { q: "Combien de temps durent les travaux ?", a: "Cela dépend de la surface et de la complexité du design. Le délai est précisé dans le devis, avant tout démarrage." },
  { q: "Fournissez-vous les matériaux ?", a: "Oui, nous pouvons fournir l'ensemble des matériaux (plaques, ossatures, enduits, éclairages) ou travailler avec ceux que vous avez déjà achetés." },
  { q: "Travaillez-vous pour les entreprises ?", a: "Oui : bureaux, boutiques, hôtels, restaurants et autres locaux professionnels." },
  { q: "Le faux plafond résiste-t-il à l'humidité ?", a: "Pour les pièces humides (salles de bain, cuisines), nous utilisons des plaques hydrofuges adaptées." },
  { q: "Intervenez-vous hors de Douala et Yaoundé ?", a: "Contactez-nous : nous étudions chaque demande au cas par cas selon la taille du chantier." },
];

export const SERVICE_OPTIONS = [...SERVICES.map((s) => s.title), "Autre"];
export const CITY_OPTIONS = ["Douala", "Yaoundé", "Autre"];

/** Galerie photo complète (public/realisations). */
export type GalleryRoom = "salon" | "chambre" | "repas" | "eau" | "entree" | "deco";

export const GALLERY_ROOMS: { key: GalleryRoom | "all"; label: string }[] = [
  { key: "all", label: "Toutes" },
  { key: "salon", label: "Salons & séjours" },
  { key: "chambre", label: "Chambres" },
  { key: "repas", label: "Salles à manger" },
  { key: "eau", label: "Salles de bain" },
  { key: "entree", label: "Entrées & couloirs" },
  { key: "deco", label: "Détails & déco" },
];

/** `addedAt` : date d'ajout, une pastille « Nouveau » s'affiche pendant 48 h. */
export const GALLERY: {
  src: string;
  title: string;
  room: GalleryRoom;
  alt: string;
  w: number;
  h: number;
  addedAt?: string;
}[] = [
  { src: "/realisations/cadre-led-rectangulaire.jpg", title: "Plafond — cadre LED rectangulaire", room: "deco", alt: "Faux plafond plat avec cadre de profilés LED rectangulaire", w: 720, h: 1280, addedAt: "2026-11-28T15:30:00+01:00" },
  { src: "/realisations/salon-rectangles-led-entrecroises.jpg", title: "Salon — rectangles LED entrecroisés", room: "salon", alt: "Plafond à décroché avec deux rectangles LED entrecroisés et suspension sphère", w: 1280, h: 720, addedAt: "2026-11-28T15:30:00+01:00" },
  { src: "/realisations/chambre-lignes-led-croisees-gorge.jpg", title: "Chambre — lignes LED croisées et gorge chaude", room: "chambre", alt: "Chambre avec lignes LED croisées, gorge lumineuse chaude et plafonnier à anneaux", w: 1280, h: 720, addedAt: "2026-11-28T15:30:00+01:00" },
  { src: "/realisations/chambre-lignes-led-paralleles.jpg", title: "Chambre — lignes LED parallèles et plafonnier", room: "chambre", alt: "Caisson avec lignes LED parallèles, gorge chaude et plafonnier rond", w: 720, h: 1280, addedAt: "2026-11-28T15:30:00+01:00" },
  { src: "/realisations/chambre-ligne-led-plafonnier.jpg", title: "Chambre — ligne LED et plafonnier rond", room: "chambre", alt: "Plafond plat traversé de lignes LED avec plafonnier rond", w: 1280, h: 720, addedAt: "2026-11-28T15:30:00+01:00" },
  { src: "/realisations/salle-de-bain-lignes-led-en-l.jpg", title: "Salle de bain — lignes LED en L", room: "eau", alt: "Salle de bain avec plafond hydrofuge et lignes LED en L", w: 720, h: 1280, addedAt: "2026-11-28T15:30:00+01:00" },
  { src: "/realisations/couloir-plafonniers-joints-creux.jpg", title: "Couloir — plafonniers et joints creux", room: "entree", alt: "Couloir avec plafonniers ronds, joints creux et gorge chaude", w: 720, h: 1280, addedAt: "2026-11-28T15:30:00+01:00" },
  { src: "/realisations/couloir-gorges-led-laterales.jpg", title: "Couloir — gorges LED latérales et spots", room: "entree", alt: "Couloir avec gorges lumineuses latérales et spots encastrés", w: 720, h: 1280, addedAt: "2026-11-28T15:30:00+01:00" },
  { src: "/realisations/salon-lignes-led-lustre-carre.jpg", title: "Salon — lignes LED en cascade et lustre carré", room: "salon", alt: "Grand salon avec lignes LED en cascade, spots et lustre à cadres carrés", w: 1280, h: 720, addedAt: "2026-11-28T15:30:00+01:00" },
  { src: "/realisations/chantier-caisson-courbe-plaques-hydrofuges.jpg", title: "Chantier — caisson courbe en plaques hydrofuges", room: "deco", alt: "Caisson à forme courbe en plaques de plâtre hydrofuges, avant bandes et peinture", w: 1280, h: 721, addedAt: "2026-11-28T15:30:00+01:00" },
  { src: "/realisations/chantier-caisson-geometrique-entrelace.jpg", title: "Chantier — caisson géométrique entrelacé", room: "deco", alt: "Caisson géométrique à cadres entrelacés en plaques hydrofuges, avant bandes et peinture", w: 736, h: 916, addedAt: "2026-11-28T15:30:00+01:00" },
  { src: "/realisations/chantier-caisson-plaques-hydrofuges.jpg", title: "Chantier — caisson en plaques hydrofuges", room: "deco", alt: "Faux plafond en plaques hydrofuges avec caisson décalé, en cours de pose", w: 1280, h: 721, addedAt: "2026-11-28T15:30:00+01:00" },
  { src: "/realisations/salon-caissons-lignes-led-spots.jpg", title: "Salon — caissons étagés, lignes LED et spots", room: "salon", alt: "Grand salon avec caissons étagés, gorges chaudes, lignes LED et spots encastrés", w: 1280, h: 720, addedAt: "2026-11-28T15:30:00+01:00" },
  { src: "/realisations/chambre-double-caisson-carre.jpg", title: "Chambre — double caisson carré", room: "chambre", alt: "Plafond à double caisson carré en retrait, avant éclairage", w: 1040, h: 780, addedAt: "2026-11-28T15:30:00+01:00" },
  { src: "/realisations/chambre-caissons-gorges-led-chaudes.jpg", title: "Chambre — caissons et gorges LED chaudes", room: "chambre", alt: "Chambre avec caissons emboîtés et gorges lumineuses chaudes", w: 608, h: 1080, addedAt: "2026-11-28T15:30:00+01:00" },
  { src: "/realisations/plafond_02.jpg", title: "Salon — caisson LED et suspension circulaire", room: "salon", alt: "Salon avec faux plafond à caisson, lignes LED et suspension circulaire", w: 1401, h: 1600 },
  { src: "/realisations/plafond_14.jpg", title: "Séjour — caissons superposés et rosace", room: "salon", alt: "Séjour avec plafond à caissons superposés, corniches LED et rosace", w: 1600, h: 1597 },
  { src: "/realisations/plafond_10.jpg", title: "Mur TV — arche lumineuse et niches", room: "deco", alt: "Mur TV en plâtre avec arche lumineuse, niches éclairées et plafond circulaire", w: 1600, h: 1465 },
  { src: "/realisations/plafond_01.jpg", title: "Chambre — caisson plat et spots", room: "chambre", alt: "Faux plafond plat avec gorge lumineuse et spots encastrés", w: 1486, h: 1600 },
  { src: "/realisations/plafond_03.jpg", title: "Plafond — motifs géométriques lumineux", room: "deco", alt: "Plafond à motifs géométriques lumineux en plâtre", w: 1343, h: 1600 },
  { src: "/realisations/plafond_04.jpg", title: "Séjour — plafond à décrochés et anneaux", room: "salon", alt: "Faux plafond à décrochés avec spots et suspension à anneaux", w: 899, h: 1600 },
  { src: "/realisations/plafond_06.jpg", title: "Salon — lignes LED en cours de finition", room: "salon", alt: "Plafond avec lignes LED et spots, en cours de finition", w: 909, h: 1600 },
  { src: "/realisations/plafond_07.jpg", title: "Salon — caisson et lignes LED croisées", room: "salon", alt: "Caisson lumineux avec lignes LED croisées", w: 1187, h: 1600 },
  { src: "/realisations/plafond_08.jpg", title: "Chambre — profilés LED et spots", room: "chambre", alt: "Plafond avec profilés LED encastrés et spots", w: 1076, h: 1600 },
  { src: "/realisations/plafond_09.jpg", title: "Chantier — profilés LED avant peinture", room: "deco", alt: "Profilés LED encastrés dans un plafond avant peinture", w: 1600, h: 1208 },
  { src: "/realisations/plafond_11.jpg", title: "Appartement — gorge LED et lignes lumineuses", room: "salon", alt: "Pièce avec faux plafond, gorge LED et lignes lumineuses", w: 1101, h: 1600 },
  { src: "/realisations/plafond_12.jpg", title: "Salon — gorges lumineuses et suspension", room: "salon", alt: "Plafond à décroché avec gorges lumineuses et suspension", w: 1600, h: 1600 },
  { src: "/realisations/plafond_13.jpg", title: "Salon — caisson central à motif LED", room: "salon", alt: "Caisson central avec motif LED et gorge lumineuse chaude", w: 1600, h: 1600 },
  { src: "/realisations/plafond_15.jpg", title: "Chambre — lignes LED géométriques", room: "chambre", alt: "Plafond avec lignes LED géométriques", w: 1600, h: 1200 },
  { src: "/realisations/plafond_16.jpg", title: "Décoration — encadrement en staff", room: "deco", alt: "Encadrement mural en staff et corniche décorative", w: 1600, h: 1200 },
  { src: "/realisations/plafond_17.jpg", title: "Hall d'entrée — caissons lumineux", room: "entree", alt: "Hall avec plafond à caissons lumineux et spots", w: 1600, h: 1200 },
  { src: "/realisations/plafond_18.jpg", title: "Couloir — gorge LED et spots", room: "entree", alt: "Couloir avec gorge lumineuse LED et spots encastrés", w: 1600, h: 1200 },
  { src: "/realisations/plafond_19.jpg", title: "Séjour — caisson et spots encastrés", room: "salon", alt: "Faux plafond à caisson avec gorge LED et spots", w: 1460, h: 1600 },
  { src: "/realisations/plafond_20.jpg", title: "Chambre — caisson lumineux et suspension", room: "chambre", alt: "Caisson lumineux avec suspension à anneaux et spots carrés", w: 1600, h: 1600 },
  { src: "/realisations/salon-caissons-arrondis-lustre.jpg", title: "Salon — caissons arrondis et lustre cristal", room: "salon", alt: "Salon avec faux plafond à caissons arrondis, gorges LED, spots et lustre en cristal", w: 1200, h: 1600 },
  { src: "/realisations/sejour-lignes-led.jpg", title: "Séjour ouvert — lignes LED encastrées", room: "salon", alt: "Séjour et salle à manger avec lignes LED encastrées dans un plafond plat", w: 1600, h: 1591 },
  { src: "/realisations/salle-a-manger-caisson-circulaire.jpg", title: "Salle à manger — caisson circulaire lumineux", room: "repas", alt: "Salle à manger avec grand caisson circulaire, gorge LED et lustre boule", w: 1280, h: 1600 },
  { src: "/realisations/salon-double-caisson-lustre.jpg", title: "Salon — double caisson carré et lustre", room: "salon", alt: "Plafond à double caisson carré avec gorge lumineuse chaude et lustre", w: 1514, h: 1600 },
  { src: "/realisations/plafond-lignes-led-angle.jpg", title: "Plafond — lignes LED en angle", room: "deco", alt: "Plafond plat avec profilés LED en angle et gorge périphérique", w: 1600, h: 1024 },
  { src: "/realisations/bibliotheque-caisson-spots.jpg", title: "Bureau-bibliothèque — caisson suspendu et spots", room: "deco", alt: "Bureau-bibliothèque avec caisson suspendu, spots décoratifs et gorge LED blanche", w: 1600, h: 1200 },
  { src: "/realisations/chambre-cercles-concentriques.jpg", title: "Chambre — cercles concentriques lumineux", room: "chambre", alt: "Plafond à cercles concentriques lumineux avec spots, au-dessus d'une tête de lit éclairée", w: 1600, h: 1600 },
  { src: "/realisations/dressing-lignes-led.jpg", title: "Dressing — lignes LED et gorge périphérique", room: "chambre", alt: "Plafond de dressing avec lignes LED en décalé et gorge lumineuse", w: 1600, h: 1600 },
  { src: "/realisations/salle-a-manger-suspensions.jpg", title: "Salle à manger — double caisson et suspensions", room: "repas", alt: "Salle à manger avec double caisson lumineux, spots et suspensions dorées", w: 1600, h: 1200 },
  { src: "/realisations/salle-de-bain-lignes-led.jpg", title: "Salle de bain — lignes LED en plafond hydrofuge", room: "eau", alt: "Salle de bain avec plafond hydrofuge et lignes LED géométriques", w: 1281, h: 1600 },
  { src: "/realisations/salle-d-eau-lignes-gorge.jpg", title: "Salle d'eau — lignes LED et gorge chaude", room: "eau", alt: "Salle d'eau avec lignes LED blanches et gorge lumineuse chaude", w: 1436, h: 1600 },
];

/** Photos brutes de chantier et leur version retouchée, affichées côte à côte. */
export const BEFORE_AFTER = [
  { before: "/realisations/cadre-led-rectangulaire-avant.jpg", after: "/realisations/cadre-led-rectangulaire.jpg", title: "Plafond — cadre LED rectangulaire", alt: "Faux plafond plat avec cadre de profilés LED rectangulaire", w: 720, h: 1280, addedAt: "2026-11-28T15:30:00+01:00" },
  { before: "/realisations/salon-rectangles-led-entrecroises-avant.jpg", after: "/realisations/salon-rectangles-led-entrecroises.jpg", title: "Salon — rectangles LED entrecroisés", alt: "Plafond à décroché avec deux rectangles LED entrecroisés et suspension sphère", w: 1280, h: 720, addedAt: "2026-11-28T15:30:00+01:00" },
  { before: "/realisations/chambre-lignes-led-croisees-gorge-avant.jpg", after: "/realisations/chambre-lignes-led-croisees-gorge.jpg", title: "Chambre — lignes LED croisées et gorge chaude", alt: "Chambre avec lignes LED croisées, gorge lumineuse chaude et plafonnier à anneaux", w: 1280, h: 720, addedAt: "2026-11-28T15:30:00+01:00" },
  { before: "/realisations/chambre-lignes-led-paralleles-avant.jpg", after: "/realisations/chambre-lignes-led-paralleles.jpg", title: "Chambre — lignes LED parallèles et plafonnier", alt: "Caisson avec lignes LED parallèles, gorge chaude et plafonnier rond", w: 720, h: 1280, addedAt: "2026-11-28T15:30:00+01:00" },
  { before: "/realisations/chambre-ligne-led-plafonnier-avant.jpg", after: "/realisations/chambre-ligne-led-plafonnier.jpg", title: "Chambre — ligne LED et plafonnier rond", alt: "Plafond plat traversé de lignes LED avec plafonnier rond", w: 1280, h: 720, addedAt: "2026-11-28T15:30:00+01:00" },
  { before: "/realisations/salle-de-bain-lignes-led-en-l-avant.jpg", after: "/realisations/salle-de-bain-lignes-led-en-l.jpg", title: "Salle de bain — lignes LED en L", alt: "Salle de bain avec plafond hydrofuge et lignes LED en L", w: 720, h: 1280, addedAt: "2026-11-28T15:30:00+01:00" },
  { before: "/realisations/couloir-plafonniers-joints-creux-avant.jpg", after: "/realisations/couloir-plafonniers-joints-creux.jpg", title: "Couloir — plafonniers et joints creux", alt: "Couloir avec plafonniers ronds, joints creux et gorge chaude", w: 720, h: 1280, addedAt: "2026-11-28T15:30:00+01:00" },
  { before: "/realisations/couloir-gorges-led-laterales-avant.jpg", after: "/realisations/couloir-gorges-led-laterales.jpg", title: "Couloir — gorges LED latérales et spots", alt: "Couloir avec gorges lumineuses latérales et spots encastrés", w: 720, h: 1280, addedAt: "2026-11-28T15:30:00+01:00" },
  { before: "/realisations/salon-lignes-led-lustre-carre-avant.jpg", after: "/realisations/salon-lignes-led-lustre-carre.jpg", title: "Salon — lignes LED en cascade et lustre carré", alt: "Grand salon avec lignes LED en cascade, spots et lustre à cadres carrés", w: 1280, h: 720, addedAt: "2026-11-28T15:30:00+01:00" },
  { before: "/realisations/chantier-caisson-courbe-plaques-hydrofuges-avant.jpg", after: "/realisations/chantier-caisson-courbe-plaques-hydrofuges.jpg", title: "Chantier — caisson courbe en plaques hydrofuges", alt: "Caisson à forme courbe en plaques de plâtre hydrofuges, avant bandes et peinture", w: 1280, h: 721, addedAt: "2026-11-28T15:30:00+01:00" },
  { before: "/realisations/chantier-caisson-geometrique-entrelace-avant.jpg", after: "/realisations/chantier-caisson-geometrique-entrelace.jpg", title: "Chantier — caisson géométrique entrelacé", alt: "Caisson géométrique à cadres entrelacés en plaques hydrofuges, avant bandes et peinture", w: 736, h: 916, addedAt: "2026-11-28T15:30:00+01:00" },
  { before: "/realisations/chantier-caisson-plaques-hydrofuges-avant.jpg", after: "/realisations/chantier-caisson-plaques-hydrofuges.jpg", title: "Chantier — caisson en plaques hydrofuges", alt: "Faux plafond en plaques hydrofuges avec caisson décalé, en cours de pose", w: 1280, h: 721, addedAt: "2026-11-28T15:30:00+01:00" },
  { before: "/realisations/salon-caissons-lignes-led-spots-avant.jpg", after: "/realisations/salon-caissons-lignes-led-spots.jpg", title: "Salon — caissons étagés, lignes LED et spots", alt: "Grand salon avec caissons étagés, gorges chaudes, lignes LED et spots encastrés", w: 1280, h: 720, addedAt: "2026-11-28T15:30:00+01:00" },
  { before: "/realisations/chambre-double-caisson-carre-avant.jpg", after: "/realisations/chambre-double-caisson-carre.jpg", title: "Chambre — double caisson carré", alt: "Plafond à double caisson carré en retrait, avant éclairage", w: 1040, h: 780, addedAt: "2026-11-28T15:30:00+01:00" },
  { before: "/realisations/chambre-caissons-gorges-led-chaudes-avant.jpg", after: "/realisations/chambre-caissons-gorges-led-chaudes.jpg", title: "Chambre — caissons et gorges LED chaudes", alt: "Chambre avec caissons emboîtés et gorges lumineuses chaudes", w: 608, h: 1080, addedAt: "2026-11-28T15:30:00+01:00" },
];
