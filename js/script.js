const livres = [
  {
    id: 1,
    titre: "Les Misérables",
    auteur: "Victor Hugo",
    type: "Romans",
    categorie: "Historique",
    langue: "Français",
    prix: 24,
    image: "images/produit1.jpg",
    court: "L'épopée de Jean Valjean dans la France du XIXe siècle.",
    detail:
      "Chef-d'œuvre de Victor Hugo : l'ancien forçat Jean Valjean cherche la rédemption pendant que l'inspecteur Javert le traque, sur fond de misère, de barricades et de révolution.",
  },
  {
    id: 2,
    titre: "The Hobbit",
    auteur: "J.R.R. Tolkien",
    type: "Romans",
    categorie: "Fantasy",
    langue: "Anglais",
    prix: 28,
    image: "images/produit2.jpg",
    court: "Bilbon quitte sa maison pour affronter un dragon.",
    detail:
      "Bilbon Baggins, hobbit paisible, est entraîné par le magicien Gandalf et treize nains dans une quête pour reprendre un trésor gardé par le dragon Smaug.",
  },
  {
    id: 3,
    titre: "Winnetou",
    auteur: "Karl May",
    type: "Romans",
    categorie: "Action",
    langue: "Allemand",
    prix: 26,
    image: "images/produit3.jpg",
    court: "Aventures dans l'Ouest américain entre deux amis.",
    detail:
      "Dans l'Ouest sauvage, un jeune Allemand devient l'ami de Winnetou, chef apache. Duels, poursuites et fidélité rythment ce grand classique de l'aventure.",
  },
  {
    id: 4,
    titre: "Mémoire de la chair",
    auteur: "Ahlam Mostaghanemi",
    type: "Romans",
    categorie: "Romantique",
    langue: "Arabe",
    prix: 22,
    image: "images/produit4.jpg",
    court: "Un amour impossible entre mémoire et exil.",
    detail:
      "Un ancien combattant devenu peintre à Paris tombe amoureux de la fille d'un ancien compagnon de lutte, entre passion, souvenirs de la guerre et exil.",
  },
  {
    id: 5,
    titre: "Tintin au Tibet",
    auteur: "Hergé",
    type: "Bandes dessinées",
    categorie: "Aventure",
    langue: "Français",
    prix: 18,
    image: "images/produit5.jpg",
    court: "Tintin part sauver son ami Tchang dans l'Himalaya.",
    detail:
      "Après un accident d'avion, Tintin est persuadé que son ami Tchang a survécu. Il part à sa recherche au cœur de l'Himalaya, accompagné du capitaine Haddock.",
  },
  {
    id: 6,
    titre: "Astérix le Gaulois",
    auteur: "Goscinny et Uderzo",
    type: "Bandes dessinées",
    categorie: "Humour",
    langue: "Français",
    prix: 16,
    image: "images/produit6.jpg",
    court: "Le premier album des aventures du village gaulois.",
    detail:
      "Les Romains veulent percer le secret de la potion magique du druide Panoramix. Astérix et Obélix défendent leur village avec humour et courage.",
  },
  {
    id: 7,
    titre: "Cahier d'exercices de mathématiques",
    auteur: "Collectif",
    type: "Livres éducatifs",
    categorie: "Scolaire et parascolaire",
    langue: "Français",
    prix: 12,
    image: "images/produit7.jpg",
    court: "Exercices corrigés pour réviser toute l'année.",
    detail:
      "Un cahier d'entraînement progressif avec exercices et corrigés, pour consolider le programme scolaire à la maison.",
  },
  {
    id: 8,
    titre: "Mon premier dictionnaire illustré",
    auteur: "Collectif",
    type: "Livres éducatifs",
    categorie: "Jeunesse",
    langue: "Français",
    prix: 15,
    image: "images/produit8.jpg",
    court: "Les mots de tous les jours expliqués avec des images.",
    detail:
      "Un dictionnaire pour les premiers lecteurs : définitions simples, illustrations en couleur et exemples de phrases pour enrichir le vocabulaire.",
  },
  {
    id: 9,
    titre: "Sapiens : une brève histoire de l'humanité",
    auteur: "Yuval Noah Harari",
    type: "Livres éducatifs",
    categorie: "Vulgarisation et culture générale",
    langue: "Français",
    prix: 35,
    image: "images/produit9.jpg",
    court: "L'histoire de l'humanité, de la préhistoire à aujourd'hui.",
    detail:
      "Yuval Noah Harari raconte comment Homo sapiens a conquis la planète, des chasseurs-cueilleurs à la révolution scientifique.",
  },
  {
    id: 10,
    titre: "Apprendre à programmer en s'amusant",
    auteur: "Collectif",
    type: "Livres éducatifs",
    categorie: "Interactif numérique",
    langue: "Français",
    prix: 30,
    image: "images/produit10.jpg",
    court: "Initiation au code par des jeux et des défis.",
    detail:
      "Un ouvrage numérique interactif : défis, mini-jeux et exercices corrigés en ligne pour découvrir la logique de la programmation pas à pas.",
  },
  {
    id: 11,
    titre: "Clean Code",
    auteur: "Robert C. Martin",
    type: "Ouvrages professionnels",
    categorie: "Informatique",
    langue: "Anglais",
    prix: 55,
    image: "images/produit11.jpg",
    court: "Écrire du code lisible et facile à maintenir.",
    detail:
      "Robert C. Martin présente des principes et des exemples concrets pour nommer, structurer et tester son code afin qu'il reste clair dans le temps.",
  },
  {
    id: 12,
    titre: "Les bases de la gestion de projet",
    auteur: "Collectif",
    type: "Ouvrages professionnels",
    categorie: "Management",
    langue: "Français",
    prix: 40,
    image: "images/produit12.jpg",
    court: "Planifier, suivre et livrer un projet en équipe.",
    detail:
      "Les étapes clés d'un projet : cadrage, planning, budget, suivi des risques et communication avec l'équipe.",
  },
];

let panier = [];
const sauvegarde = localStorage.getItem("panier");
if (sauvegarde) panier = JSON.parse(sauvegarde);

function majCompteur() {
  const nb = document.getElementById("nb-panier");
  if (!nb) return;
  let n = 0;
  panier.forEach((ligne) => {
    n += ligne.quantite;
  });
  nb.textContent = n;
}

function sauver() {
  localStorage.setItem("panier", JSON.stringify(panier));
  majCompteur();
}

function el(balise, classe, texte) {
  const e = document.createElement(balise);
  if (classe) e.className = classe;
  if (texte) e.textContent = texte;
  return e;
}

function trouverLivre(id) {
  for (const l of livres) {
    if (l.id === id) return l;
  }
  return null;
}

function lireQuantite(champ) {
  let q = parseInt(champ.value, 10);
  if (isNaN(q) || q < 1) q = 1;
  if (q > 99) q = 99;
  return q;
}

function calculerTotal() {
  let total = 0;
  panier.forEach((ligne) => {
    total += trouverLivre(ligne.id).prix * ligne.quantite;
  });
  return total;
}

function vider(zone) {
  while (zone.firstChild) zone.removeChild(zone.firstChild);
}

function afficherInfo(texte) {
  const info = document.getElementById("info");
  if (info) info.textContent = texte;
}

function ajouter(id, quantite) {
  let trouve = false;
  for (const ligne of panier) {
    if (ligne.id === id) {
      ligne.quantite += quantite;
      trouve = true;
    }
  }
  if (!trouve) panier.push({ id: id, quantite: quantite });
  sauver();
  afficherInfo("« " + trouverLivre(id).titre + " » a été ajouté au panier.");
}

function supprimer(id) {
  panier = panier.filter((ligne) => ligne.id !== id);
  sauver();
  afficherPanier();
}

function creerCarte(livre, accueil) {
  const carte = el("article", "carte");
  const img = document.createElement("img");
  img.src = livre.image;
  img.alt = "Couverture de " + livre.titre;
  carte.appendChild(img);

  const corps = el("div", "carte-corps");
  corps.appendChild(el("h3", "", livre.titre));
  corps.appendChild(el("p", "auteur", livre.auteur));
  corps.appendChild(el("span", "badge", livre.categorie));
  corps.appendChild(el("p", "", livre.court));
  corps.appendChild(el("p", "prix", livre.prix.toFixed(2) + " DT"));

  const actions = el("div", "actions");
  const voir = el("a", "btn secondaire", "Voir la fiche");
  voir.setAttribute("href", "produit.html?id=" + livre.id);
  actions.appendChild(voir);
  if (!accueil) {
    const ajout = el("button", "btn", "Ajouter au panier");
    ajout.type = "button";
    ajout.addEventListener("click", () => ajouter(livre.id, 1));
    actions.appendChild(ajout);
  }
  corps.appendChild(actions);
  carte.appendChild(corps);
  return carte;
}

function afficherCatalogue() {
  const liste = document.getElementById("liste");
  const motCle = document
    .getElementById("recherche")
    .value.trim()
    .toLowerCase();
  const type = document.getElementById("filtre").value;

  const resultat = livres.filter(
    (l) =>
      (type === "" || l.type === type) &&
      (l.titre.toLowerCase().includes(motCle) ||
        l.auteur.toLowerCase().includes(motCle))
  );

  vider(liste);
  resultat.forEach((l) => liste.appendChild(creerCarte(l, false)));
  if (resultat.length === 0) {
    liste.appendChild(
      el("p", "", "Aucun livre ne correspond à votre recherche.")
    );
  }
}

function afficherFiche() {
  const zone = document.getElementById("fiche");
  const id = parseInt(location.search.split("=")[1], 10);
  const livre = trouverLivre(id);

  if (livre === null) {
    vider(zone);
    zone.appendChild(
      el(
        "p",
        "",
        "Livre introuvable. Retournez au catalogue pour en choisir un."
      )
    );
    return;
  }

  document.title = livre.titre + " – BookStore";
  const img = document.getElementById("fiche-img");
  img.src = livre.image;
  img.alt = "Couverture de " + livre.titre;
  document.getElementById("fiche-titre").textContent = livre.titre;
  document.getElementById("fiche-auteur").textContent = livre.auteur;
  document.getElementById("fiche-detail").textContent = livre.detail;
  document.getElementById("fiche-prix").textContent =
    livre.prix.toFixed(2) + " DT";

  const carac = document.getElementById("fiche-carac");
  carac.appendChild(
    el("li", "", "Catégorie : " + livre.type + " – " + livre.categorie)
  );
  carac.appendChild(el("li", "", "Langue : " + livre.langue));
  carac.appendChild(el("li", "", "Auteur : " + livre.auteur));

  document.getElementById("fiche-ajout").addEventListener("click", () => {
    ajouter(livre.id, lireQuantite(document.getElementById("fiche-qte")));
  });
}

function afficherPanier() {
  const corps = document.getElementById("corps-panier");
  vider(corps);

  panier.forEach((ligne) => {
    const livre = trouverLivre(ligne.id);
    const tr = document.createElement("tr");
    tr.appendChild(el("td", "", livre.titre));
    tr.appendChild(el("td", "", livre.prix.toFixed(2) + " DT"));

    const tdQte = document.createElement("td");
    const champ = document.createElement("input");
    champ.type = "number";
    champ.min = 1;
    champ.max = 99;
    champ.value = ligne.quantite;
    champ.setAttribute("aria-label", "Quantité de " + livre.titre);
    champ.addEventListener("change", () => {
      ligne.quantite = lireQuantite(champ);
      sauver();
      afficherPanier();
    });
    tdQte.appendChild(champ);
    tr.appendChild(tdQte);

    tr.appendChild(
      el("td", "", (livre.prix * ligne.quantite).toFixed(2) + " DT")
    );

    const tdSup = document.createElement("td");
    const btn = el("button", "btn secondaire", "Supprimer");
    btn.type = "button";
    btn.addEventListener("click", () => supprimer(ligne.id));
    tdSup.appendChild(btn);
    tr.appendChild(tdSup);

    corps.appendChild(tr);
  });

  document.getElementById("total").textContent =
    calculerTotal().toFixed(2) + " DT";
  document.getElementById("table-panier").hidden = panier.length === 0;
  document.getElementById("panier-vide").hidden = panier.length > 0;
  document.getElementById("vers-commande").hidden = panier.length === 0;
}

function verifierChamp(champ) {
  const erreur = champ.nextElementSibling;
  let message = "";
  if (champ.validity.valueMissing || champ.value.trim() === "") {
    message = "Ce champ est obligatoire.";
  } else if (
    champ.validity.typeMismatch ||
    champ.validity.patternMismatch ||
    champ.validity.tooShort
  ) {
    message = champ.getAttribute("data-msg");
  }
  erreur.textContent = message;
  return message === "";
}

function afficherResume() {
  const resume = document.getElementById("resume");
  if (panier.length === 0) {
    resume.textContent =
      "Votre panier est vide. Ajoutez un livre depuis le catalogue avant de commander.";
    return;
  }
  let n = 0;
  panier.forEach((ligne) => {
    n += ligne.quantite;
  });
  resume.textContent =
    "Votre panier : " +
    n +
    " article(s), total " +
    calculerTotal().toFixed(2) +
    " DT.";
}

function construireRecap() {
  const recap = document.getElementById("recap");
  const livraison = document.getElementById("livraison");
  const paiement = document.getElementById("paiement");
  vider(recap);
  recap.appendChild(el("h3", "", "Récapitulatif de la commande"));
  recap.appendChild(
    el(
      "p",
      "",
      "Client : " +
        document.getElementById("prenom").value.trim() +
        " " +
        document.getElementById("nom").value.trim()
    )
  );
  recap.appendChild(
    el("p", "", "E-mail : " + document.getElementById("email").value.trim())
  );
  recap.appendChild(
    el("p", "", "Téléphone : " + document.getElementById("tel").value.trim())
  );
  recap.appendChild(
    el("p", "", "Adresse : " + document.getElementById("adresse").value.trim())
  );
  recap.appendChild(
    el(
      "p",
      "",
      "Livraison : " + livraison.options[livraison.selectedIndex].text
    )
  );
  recap.appendChild(
    el(
      "p",
      "",
      "Paiement : " +
        paiement.options[paiement.selectedIndex].text +
        " (fictif)"
    )
  );
  panier.forEach((ligne) => {
    const livre = trouverLivre(ligne.id);
    recap.appendChild(
      el(
        "p",
        "",
        ligne.quantite +
          " × " +
          livre.titre +
          " : " +
          (livre.prix * ligne.quantite).toFixed(2) +
          " DT"
      )
    );
  });
  recap.appendChild(
    el("p", "prix", "Total : " + calculerTotal().toFixed(2) + " DT")
  );
}

function initialiserCommande() {
  const form = document.getElementById("form-commande");
  const champs = form.querySelectorAll("input, select");
  const message = document.getElementById("message");
  const succes = document.getElementById("succes");
  const recap = document.getElementById("recap");
  const btnConfirmer = document.getElementById("confirmer");

  afficherResume();
  for (const champ of champs) {
    champ.addEventListener("blur", () => verifierChamp(champ));
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    message.textContent = "";
    succes.textContent = "";
    btnConfirmer.hidden = true;
    vider(recap);

    let valide = true;
    for (const champ of champs) {
      if (!verifierChamp(champ)) valide = false;
    }
    if (panier.length === 0) {
      message.textContent =
        "Votre panier est vide : ajoutez un livre avant de commander.";
      valide = false;
    }
    if (valide) {
      construireRecap();
      btnConfirmer.hidden = false;
    }
  });

  btnConfirmer.addEventListener("click", () => {
    succes.textContent =
      "Merci " +
      document.getElementById("prenom").value.trim() +
      " ! Votre commande de " +
      calculerTotal().toFixed(2) +
      " DT est enregistrée (paiement fictif).";
    panier = [];
    sauver();
    afficherResume();
    form.reset();
    vider(recap);
    btnConfirmer.hidden = true;
  });
}

document.addEventListener("DOMContentLoaded", () => {
  majCompteur();

  const vedette = document.getElementById("vedette");
  if (vedette) {
    livres
      .filter((l) => l.id === 1 || l.id === 5 || l.id === 9 || l.id === 11)
      .forEach((l) => vedette.appendChild(creerCarte(l, true)));
  }

  if (document.getElementById("liste")) {
    afficherCatalogue();
    document
      .getElementById("recherche")
      .addEventListener("input", afficherCatalogue);
    document
      .getElementById("filtre")
      .addEventListener("change", afficherCatalogue);
  }
  if (document.getElementById("fiche")) afficherFiche();
  if (document.getElementById("corps-panier")) afficherPanier();
  if (document.getElementById("form-commande")) initialiserCommande();
});
