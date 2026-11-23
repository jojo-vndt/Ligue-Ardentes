/* =========================================================
   CONFIGURATION DE TA BOUTIQUE : c'est le SEUL fichier à modifier
   pour changer les prix, les textes produits et les liens de paiement.
   ---------------------------------------------------------
   stripeLink : colle ici le "Payment Link" Stripe du produit
   (ex : "https://buy.stripe.com/abc123"). Tant qu'il est vide,
   le bouton affiche un message « bientôt disponible ».
   ========================================================= */

const BOUTIQUE = {
  nom: "Pattoune",
  email: "contact@pattoune.be",          // ← ton email de contact
  livraisonOfferteDes: 35,               // livraison offerte à partir de X €
  delaiLivraison: "48 à 72 h",

  produits: [
    {
      id: "brosse",
      nom: "Brosse autonettoyante",
      accroche: "Fini les poils partout : un clic et la brosse se vide toute seule.",
      points: [
        "Bouton autonettoyant : les poils tombent d'un geste",
        "Picots arrondis qui ne griffent pas la peau",
        "Poignée antidérapante, idéale pour poils courts et longs",
        "Disponible en rose ou bleu"
      ],
      prix: 14.90,
      prixBarre: 24.90,
      image: "img/brosse-main.jpg",
      image2: "img/brosses-duo.jpg",
      badge: "Best-seller",
      stripeLink: ""
    },
    {
      id: "gant",
      nom: "Gant de toilettage",
      accroche: "Une caresse qui retire les poils morts. Votre chien va adorer.",
      points: [
        "Picots en silicone doux, effet massage",
        "Ajustable avec scratch : s'adapte à toutes les mains",
        "Parfait pour les chiens qui ont peur de la brosse",
        "Lavable à l'eau"
      ],
      prix: 9.90,
      prixBarre: 16.90,
      image: "img/gant.jpg",
      badge: "",
      stripeLink: ""
    },
    {
      id: "tapis",
      nom: "Tapis de léchage anti-stress",
      accroche: "Il mange plus lentement, il se calme, il s'occupe.",
      points: [
        "Ralentit les repas des chiens trop gloutons",
        "Le léchage apaise : idéal pour le bain, l'orage, la solitude",
        "Silicone alimentaire, sans BPA",
        "Passe au lave-vaisselle"
      ],
      prix: 12.90,
      prixBarre: 19.90,
      image: "img/tapis-lechage.jpg",
      badge: "Coup de cœur",
      stripeLink: ""
    },
    {
      id: "rouleau",
      nom: "Rouleau ramasse-poils réutilisable",
      accroche: "Canapé, voiture, vêtements : tous les poils disparaissent.",
      points: [
        "Réutilisable à l'infini, sans recharge adhésive",
        "Réservoir qui se vide en un geste",
        "Efficace sur tissus, plaids et sièges auto",
        "Zéro déchet, aucune pile"
      ],
      prix: 16.90,
      prixBarre: 27.90,
      image: "img/rouleau.jpg",
      badge: "",
      stripeLink: ""
    }
  ],

  pack: {
    nom: "Le Pack Complet Pattoune",
    description: "Les 4 indispensables pour un chien propre, calme et une maison sans poils.",
    prix: 39.90,
    stripeLink: ""
  }
};
