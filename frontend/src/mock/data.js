// Mock data for Résidence NATOMA

export const projectInfo = {
  name: "Résidence NATOMA",
  location: "Almadies, Dakar",
  status: "En construction - Gros œuvre au 4ème étage",
  totalFloors: "R+8",
  apartmentType: "F5",
  surface: "250 m²",
  startingPrice: "250 000 000 FCFA",
  virtualTourUrl: "https://vr.shinewonder.com/pano/page/publik/pklimit?inf=@DBFFDBMMFBBEFDA@"
};

export const contactInfo = {
  phones: ["+221 77 637 54 45", "+221 33 867 73 89"],
  whatsapp: "+221 77 637 54 45",
  email: "contact@sogi-suarl.com",
  company: "SOGI SUARL",
  addresses: {
    dakar: "Almadies, Dakar, Sénégal",
    france: "Paris, France"
  },
  socialMedia: {
    facebook: "#",
    instagram: "#"
  }
};

export const paymentPlan = [
  {
    phase: "Réservation",
    percentage: 10,
    description: "À la signature du contrat de réservation",
    amount: "25 000 000 FCFA"
  },
  {
    phase: "Pendant Construction",
    percentage: 70,
    description: "Paiements échelonnés selon avancement des travaux",
    amount: "175 000 000 FCFA"
  },
  {
    phase: "Remise des Clés",
    percentage: 20,
    description: "Solde à la livraison de l'appartement",
    amount: "50 000 000 FCFA"
  }
];

export const vefaAdvantages = [
  {
    title: "Prix Préférentiels",
    description: "Tarifs avantageux avant achèvement du projet",
    icon: "piggy-bank"
  },
  {
    title: "Garantie Décennale",
    description: "Protection constructeur pendant 10 ans",
    icon: "shield-check"
  },
  {
    title: "Paiement Échelonné",
    description: "Facilités de paiement sur 24 mois",
    icon: "calendar"
  },
  {
    title: "Valorisation Assurée",
    description: "Forte appréciation immobilière aux Almadies",
    icon: "trending-up"
  }
];

export const apartmentGallery = [
  {
    url: "https://customer-assets.emergentagent.com/job_perfect-match-17/artifacts/ohk6kkgs_Chambre%20Principale.jpg",
    title: "Chambre Principale",
    description: "Suite parentale avec dressing intégré"
  },
  {
    url: "https://customer-assets.emergentagent.com/job_perfect-match-17/artifacts/z4eaard8_Cuisine%20%282%29.jpg",
    title: "Cuisine Moderne",
    description: "Équipée avec électroménager haut de gamme"
  },
  {
    url: "https://customer-assets.emergentagent.com/job_perfect-match-17/artifacts/ypt3cxvw_Chambre%202%281%29.jpg",
    title: "Chambre Secondaire",
    description: "Chambre spacieuse avec rangements"
  },
  {
    url: "https://customer-assets.emergentagent.com/job_perfect-match-17/artifacts/hgvzuzwl_Chambre%203.jpg",
    title: "Chambre d'Invités",
    description: "Confort et intimité pour vos invités"
  }
];

export const companyInfo = {
  name: "SOGI SUARL",
  description: "SOGI SUARL est un promoteur et constructeur de référence au Sénégal, spécialisé dans les projets immobiliers haut standing.",
  experience: "Plus de 15 ans d'expérience",
  projects: "Nombreux projets livrés dans la région de Dakar",
  certifications: ["Agréé BTP", "Garantie décennale", "Certification qualité"]
};