/** Pages locales « Faux plafond à … » : contenu propre à chaque ville (référencement local). */
export type City = {
  slug: "faux-plafond-douala" | "faux-plafond-yaounde";
  name: "Douala" | "Yaoundé";
  title: string;
  description: string;
  intro: string;
  climate: string;
  districts: string[];
  faqs: { q: string; a: string }[];
};

export const CITIES: City[] = [
  {
    slug: "faux-plafond-douala",
    name: "Douala",
    title: "Faux plafond à Douala : pose, staff et plafond LED",
    description:
      "Faux plafond à Douala : plafonds en plâtre BA13, plafonds LED, staff, corniches et cloisons en placo. Visite et devis gratuits dans tous les quartiers de Douala.",
    intro:
      "Vous cherchez un plâtrier à Douala pour un faux plafond, une cloison en placo ou une décoration en staff ? PLACO PRO 237 conçoit et pose vos plafonds en plaque de plâtre, plats, à caissons ou à plusieurs niveaux, avec gorges lumineuses LED et spots encastrés, pour les maisons, appartements, bureaux, boutiques et hôtels de Douala.",
    climate:
      "À Douala, l'air est chaud et très humide toute l'année. Nous choisissons donc des ossatures galvanisées et, dans les cuisines, salles de bain et pièces mal ventilées, des plaques hydrofuges : votre plafond reste droit et sain dans le temps.",
    districts: ["Akwa", "Bonanjo", "Bonapriso", "Deido", "Bali", "Bonamoussadi", "Makepe", "Kotto", "Logpom", "Logbessou", "Ndokoti", "Bépanda", "Bonabéri", "Japoma", "Yassa", "PK"],
    faqs: [
      {
        q: "Combien coûte un faux plafond à Douala ?",
        a: "Le prix dépend de la surface, du design (plat, caissons, niveaux), de l'éclairage LED et des finitions. Nous venons mesurer gratuitement à Douala et vous remettons un devis détaillé, sans engagement.",
      },
      {
        q: "Intervenez-vous dans mon quartier à Douala ?",
        a: "Oui, nous intervenons dans tous les quartiers de Douala, d'Akwa et Bonapriso à Bonamoussadi, Kotto, Logpom, Bonabéri ou Japoma.",
      },
      {
        q: "Le faux plafond supporte-t-il l'humidité de Douala ?",
        a: "Oui, à condition d'utiliser les bons matériaux : ossature galvanisée et plaques hydrofuges dans les pièces humides. C'est ce que nous posons systématiquement.",
      },
      {
        q: "En combien de temps posez-vous un faux plafond ?",
        a: "Pour un salon ou une chambre, comptez généralement quelques jours, finitions comprises. Le délai exact est indiqué dans le devis, avant le démarrage.",
      },
    ],
  },
  {
    slug: "faux-plafond-yaounde",
    name: "Yaoundé",
    title: "Faux plafond à Yaoundé : pose, staff et plafond LED",
    description:
      "Faux plafond à Yaoundé : plafonds en plâtre BA13, plafonds LED, staff, corniches et cloisons en placo. Visite et devis gratuits dans tous les quartiers de Yaoundé.",
    intro:
      "Besoin d'un plâtrier à Yaoundé pour un faux plafond, une cloison en placo ou des corniches en staff ? PLACO PRO 237 réalise vos plafonds en plaque de plâtre, plats, à caissons ou à plusieurs niveaux, avec éclairage LED intégré, pour les villas, appartements, bureaux, commerces et hôtels de Yaoundé.",
    climate:
      "À Yaoundé, le faux plafond est aussi un atout de confort : associé à une isolation en laine minérale, il garde les pièces plus fraîches et plus calmes, tout en cachant gaines et câbles de climatisation.",
    districts: ["Bastos", "Golf", "Omnisport", "Essos", "Mimboman", "Ngousso", "Nlongkak", "Etoudi", "Mvan", "Odza", "Ekounou", "Biyem-Assi", "Mendong", "Nsimeyong", "Nkolbisson", "Mvog-Mbi"],
    faqs: [
      {
        q: "Combien coûte un faux plafond à Yaoundé ?",
        a: "Le prix dépend de la surface, du design (plat, caissons, niveaux), de l'éclairage LED et des finitions. Nous venons mesurer gratuitement à Yaoundé et vous remettons un devis détaillé, sans engagement.",
      },
      {
        q: "Intervenez-vous dans mon quartier à Yaoundé ?",
        a: "Oui, nous intervenons dans tous les quartiers de Yaoundé : Bastos, Omnisport, Essos, Odza, Biyem-Assi, Mendong, Nkolbisson et ailleurs.",
      },
      {
        q: "Un faux plafond rend-il la maison plus fraîche ?",
        a: "Oui : la lame d'air et l'isolant posés au-dessus du plafond limitent la chaleur qui vient de la toiture. C'est particulièrement efficace sous une toiture en tôle.",
      },
      {
        q: "En combien de temps posez-vous un faux plafond ?",
        a: "Pour un salon ou une chambre, comptez généralement quelques jours, finitions comprises. Le délai exact est indiqué dans le devis, avant le démarrage.",
      },
    ],
  },
];
