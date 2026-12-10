/* ====== CONFIGURATION (à modifier) ====== */
// Numéro WhatsApp de la boutique : format international, sans "+" ni espaces
// Exemple : 212612345678
const NUMERO_WHATSAPP = "2120709312957";

// Supabase : Dashboard > Settings > API Keys > clé "Publishable" (commence par sb_publishable_).
// Mets ICI uniquement la clé publique. JAMAIS la clé "secret" (sb_secret_...) ni "service_role".
const SUPABASE_URL = "https://ciwsrgsapnwusezytwnb.supabase.co";
const SUPABASE_CLE = "sb_publishable_SPBVYuVEWcNpm7zkajDOPA_JofROosd";

// Infos affichées au client APRÈS validation de sa commande (à remplacer par les tiennes)
const PAIEMENT = {
  titulaire: "Nom Prénom du titulaire",
  rib: "000 000 0000000000000000 00",   // virement bancaire
  mobile: "06 00 00 00 00"              // Orange Money, Inwi Money, Cash Plus, wallet bancaire
};

const T_HOMME = [40, 41, 42, 43, 44, 45];
const T_MIXTE = [38, 39, 40, 41, 42, 43, 44];

// Catalogue : pour ajouter un produit, ajoute une ligne ici.
// Photo : par défaut le site cherche  images/produit-<id>.jpg  (ex. images/produit-4.jpg).
// Un produit sans photo n'est PAS affiché. On peut aussi forcer un fichier : image: "mon-fichier.jpg".
const PRODUITS = [
  { id: 1,  nom: "Basket Urbaine",       categorie: "Baskets",    prix: 299, image: "shoes.jpg",  vignette: "urb.png",   tailles: T_MIXTE, populaire: true },
  { id: 2,  nom: "Chaussure classique",  categorie: "Classiques", prix: 399, image: "claasi.jpg", vignette: "class.png", tailles: T_HOMME, populaire: true },
  { id: 3,  nom: "Basket Tendance",      categorie: "Baskets",    prix: 279, ancienPrix: 349, image: "tend.jpg", vignette: "tend.jpg", tailles: T_MIXTE, populaire: true },
  { id: 4,  nom: "Running Pro",          categorie: "Sport",      prix: 349, tailles: T_MIXTE, populaire: true },
  { id: 5,  nom: "Mocassin Cuir",        categorie: "Classiques", prix: 459, tailles: T_HOMME },
  { id: 6,  nom: "Sandale Confort",      categorie: "Sandales",   prix: 149, tailles: T_MIXTE },
  { id: 7,  nom: "Botte Chelsea",        categorie: "Bottes",     prix: 529, tailles: T_HOMME },
  { id: 8,  nom: "Sneakers Blanches",    categorie: "Baskets",    prix: 319, ancienPrix: 399, tailles: T_MIXTE },
  { id: 9,  nom: "Chaussure de Ville",   categorie: "Classiques", prix: 429, tailles: T_HOMME },
  { id: 10, nom: "Claquette Été",        categorie: "Sandales",   prix: 99,  tailles: T_MIXTE },
  { id: 11, nom: "Sneakers Noires",      categorie: "Baskets",    prix: 339, tailles: T_MIXTE },
  { id: 12, nom: "Basket Montante",      categorie: "Baskets",    prix: 369, ancienPrix: 449, tailles: T_MIXTE },
  { id: 13, nom: "Training Flex",        categorie: "Sport",      prix: 329, tailles: T_MIXTE },
  { id: 14, nom: "Chaussure de Salle",   categorie: "Sport",      prix: 289, tailles: T_MIXTE },
  { id: 15, nom: "Sandale Cuir",         categorie: "Sandales",   prix: 189, tailles: T_MIXTE },
  { id: 16, nom: "Tong Plage",           categorie: "Sandales",   prix: 79,  tailles: T_MIXTE },
  { id: 17, nom: "Derby Marron",         categorie: "Classiques", prix: 479, tailles: T_HOMME },
  { id: 18, nom: "Botte Montagne",       categorie: "Bottes",     prix: 599, tailles: T_HOMME },
  { id: 19, nom: "Boots Daim",           categorie: "Bottes",     prix: 499, tailles: T_MIXTE },
  { id: 20, nom: "Slip-on Toile",        categorie: "Baskets",    prix: 199, tailles: T_MIXTE },
  // Emplacements supplémentaires pour tes photos de baskets : renomme le produit selon la photo
  { id: 21, nom: "Basket Classic",       categorie: "Baskets",    prix: 289, image: "basket1.jpg", tailles: T_MIXTE, populaire: true },
  { id: 22, nom: "Basket Street",        categorie: "Baskets",    prix: 309, image: "basket2.jpg", tailles: T_MIXTE },
  { id: 23, nom: "Basket Sport",         categorie: "Baskets",    prix: 329, image: "basket3.jpg", tailles: T_MIXTE },
  { id: 24, nom: "Basket Rétro",         categorie: "Baskets",    prix: 349, image: "basket4.jpg", tailles: T_MIXTE },
  { id: 25, nom: "Basket Confort",       categorie: "Baskets",    prix: 269, tailles: T_MIXTE },
  { id: 26, nom: "Basket Légère",        categorie: "Baskets",    prix: 299, tailles: T_MIXTE },
  // Chaussures de sport : photos img5 à img12 (renomme les produits selon tes photos)
  { id: 27, nom: "Sport Runner",        categorie: "Sport",      prix: 349, image: "img5.jpg", tailles: T_MIXTE, populaire: true },
  { id: 28, nom: "Sport Flex",          categorie: "Sport",      prix: 329, image: "img6.jpg", tailles: T_MIXTE },
  { id: 29, nom: "Sport Speed",         categorie: "Sport",      prix: 379, image: "img7.jpg", tailles: T_MIXTE },
  { id: 30, nom: "Sport Air",           categorie: "Sport",      prix: 399, image: "img8.jpg", tailles: T_MIXTE },
  { id: 31, nom: "Sport Pro",           categorie: "Sport",      prix: 359, image: "img9.jpg", tailles: T_MIXTE },
  { id: 32, nom: "Sport Max",           categorie: "Sport",      prix: 429, image: "img10.jpg", tailles: T_MIXTE },
  { id: 33, nom: "Sport Light",         categorie: "Sport",      prix: 299, image: "img11.jpg", tailles: T_MIXTE },
  { id: 34, nom: "Sport Grip",          categorie: "Sport",      prix: 389, image: "img12.jpg", tailles: T_MIXTE }
];

/* ====== PANIER (stocké dans le navigateur) ====== */
const CLE_PANIER = "panier";
const QTE_MAX = 10;

function lirePanier() {
  try {
    const donnees = JSON.parse(localStorage.getItem(CLE_PANIER));
    return Array.isArray(donnees) ? donnees : [];
  } catch (e) {
    return [];
  }
}

function sauverPanier(panier) {
  let ok = true;
  try {
    localStorage.setItem(CLE_PANIER, JSON.stringify(panier));
  } catch (e) { ok = false; }   // stockage bloqué (navigation privée, réglages du navigateur)
  majBadge();
  return ok;
}

function trouverProduit(id) {
  return PRODUITS.find(function (p) { return p.id === id; });
}

// Les prix viennent toujours du catalogue, jamais du panier stocké
function lignesValides() {
  return lirePanier()
    .filter(function (l) { return trouverProduit(l.id) && Number.isInteger(l.qte) && l.qte > 0; })
    .map(function (l) { return { id: l.id, taille: l.taille, qte: l.qte, produit: trouverProduit(l.id) }; });
}

function nbArticles() {
  return lignesValides().reduce(function (s, l) { return s + l.qte; }, 0);
}

function totalPanier() {
  return lignesValides().reduce(function (s, l) { return s + l.qte * l.produit.prix; }, 0);
}

function ajouterAuPanier(id, taille) {
  const panier = lirePanier();
  const ligne = panier.find(function (l) { return l.id === id && l.taille === taille; });
  if (ligne) {
    ligne.qte = Math.min(ligne.qte + 1, QTE_MAX);
  } else {
    panier.push({ id: id, taille: taille, qte: 1 });
  }
  return sauverPanier(panier);
}

function changerQuantite(id, taille, delta) {
  const panier = lirePanier();
  const ligne = panier.find(function (l) { return l.id === id && l.taille === taille; });
  if (!ligne) return;
  ligne.qte = Math.min(ligne.qte + delta, QTE_MAX);
  sauverPanier(panier.filter(function (l) { return l.qte > 0; }));
  afficherPanier();
}

function supprimerLigne(id, taille) {
  sauverPanier(lirePanier().filter(function (l) { return !(l.id === id && l.taille === taille); }));
  afficherPanier();
}

/* ====== INTERFACE ====== */
function majBadge() {
  document.querySelectorAll(".cartcount").forEach(function (el) {
    el.textContent = nbArticles();
  });
}

function notifier(message) {
  let t = document.getElementById("toast");
  if (!t) {
    t = document.createElement("div");
    t.id = "toast";
    t.setAttribute("role", "status");
    // Styles intégrés : le message reste visible même si extras.css n'est pas chargé
    t.style.cssText = "position:fixed;left:50%;bottom:24px;transform:translateX(-50%);background:#222;" +
      "color:#fff;padding:12px 20px;border-radius:8px;z-index:1000;max-width:90%;text-align:center;" +
      "pointer-events:none;transition:opacity .2s;";
    document.body.appendChild(t);
  }
  t.textContent = message;
  t.style.opacity = "1";
  clearTimeout(t._minuteur);
  t._minuteur = setTimeout(function () { t.style.opacity = "0"; }, 2500);
}

function el(tag, classe, texte) {
  const e = document.createElement(tag);
  if (classe) e.className = classe;
  if (texte !== undefined) e.textContent = texte;
  return e;
}

// Chemin de la photo du produit
function imageProduit(p, champ) {
  return p[champ] || p.image || ("images/produit-" + p.id + ".jpg");
}

// Si le nom donné n'a pas d'extension (ex. "images/baskets1"), on essaie plusieurs formats,
// d'abord dans le dossier indiqué, puis à la racine du site.
const EXTENSIONS = [".jpg", ".png", ".webp", ".jpeg", ".JPG", ".PNG", ".JPEG"];

const FAMILLES_NOMS = [["baskets", "basket", "Baskets", "Basket"], ["img", "Img", "IMG"]];

function candidatsImage(chemin) {
  if (/\.(jpe?g|png|webp|gif|avif)$/i.test(chemin)) return [chemin];
  let noms = [chemin];
  // Variantes acceptées : baskets1 / basket1 et img5 / Img5 / IMG5
  const m = chemin.match(/^(.*\/)?([A-Za-z]+)(\d+)$/);
  if (m) {
    const famille = FAMILLES_NOMS.find(function (f) { return f.indexOf(m[2]) !== -1; });
    if (famille) {
      noms = famille.map(function (prefixe) { return (m[1] || "") + prefixe + m[3]; });
    }
  }
  if (chemin.indexOf("images/") === 0) {
    noms = noms.concat(noms.map(function (n) { return n.slice(7); }));
  }
  const liste = [];
  noms.forEach(function (n) {
    EXTENSIONS.forEach(function (e) { liste.push(n + e); });
  });
  return liste;
}

function creerCarte(p, champImage) {
  const carte = el("div", "prod-card");

  const zone = el("div", "prod-img");
  const img = el("img");
  const candidats = candidatsImage(imageProduit(p, champImage));
  let essai = 0;
  img.src = candidats[0];
  img.alt = p.nom;
  img.onerror = function () {
    if (essai < candidats.length - 1) {
      essai++;
      img.src = candidats[essai];
      return;
    }
    const grille = carte.parentNode;
    carte.remove();
    if (!grille) return;
    const restant = grille.querySelectorAll(".prod-card").length;
    const compteur = document.getElementById("compteur");
    if (compteur) compteur.textContent = restant + (restant > 1 ? " produits" : " produit");
    if (restant === 0) grille.appendChild(el("p", "", "Aucun produit disponible pour le moment."));
  };
  zone.appendChild(img);
  if (p.ancienPrix) {
    zone.appendChild(el("span", "badge", "-" + Math.round((1 - p.prix / p.ancienPrix) * 100) + "%"));
  }

  const prix = el("div", "prix-bloc");
  prix.appendChild(el("span", "price", p.prix + " DH"));
  if (p.ancienPrix) prix.appendChild(el("s", "price-old", p.ancienPrix + " DH"));

  const choix = el("select", "taille");
  choix.setAttribute("aria-label", "Pointure de " + p.nom);
  choix.add(new Option("Pointure", ""));
  p.tailles.forEach(function (t) { choix.add(new Option(t, t)); });

  const bouton = el("button", "btn btn-small", "Ajouter au panier");
  bouton.type = "button";
  bouton.addEventListener("click", function () {
    if (!choix.value) {
      choix.style.outline = "3px solid #c0392b";
      setTimeout(function () { choix.style.outline = ""; }, 2000);
      choix.focus();
      notifier("Choisissez d'abord une pointure");
      return;
    }
    if (ajouterAuPanier(p.id, Number(choix.value))) {
      notifier(p.nom + " ajouté au panier");
    } else {
      notifier("Panier non enregistré : désactivez la navigation privée de votre navigateur.");
    }
  });

  carte.append(zone, el("p", "prod-cat", p.categorie), el("h3", "", p.nom), prix, choix, bouton);
  return carte;
}

// Affiche une liste de produits dans le conteneur indiqué
// champImage : "image" (boutique) ou "vignette" (accueil)
function afficherProduits(idConteneur, liste, champImage) {
  const conteneur = document.getElementById(idConteneur);
  if (!conteneur) return;
  conteneur.textContent = "";
  if (liste.length === 0) {
    conteneur.appendChild(el("p", "", "Aucun produit dans cette catégorie."));
    return;
  }
  liste.forEach(function (p) { conteneur.appendChild(creerCarte(p, champImage)); });
}

// Page boutique : filtres par catégorie (+ ?cat=Sandales dans l'adresse) et tri par prix
function initBoutique() {
  const filtres = document.getElementById("filtres");
  const tri = document.getElementById("tri");
  const compteur = document.getElementById("compteur");
  if (!filtres || !tri || !compteur) return;

  const categories = ["Tous"].concat(Array.from(new Set(PRODUITS.map(function (p) { return p.categorie; }))));
  const demande = new URLSearchParams(window.location.search).get("cat");
  let actif = categories.indexOf(demande) !== -1 ? demande : "Tous";

  function rendre() {
    let liste = PRODUITS.filter(function (p) { return actif === "Tous" || p.categorie === actif; });
    if (tri.value === "asc") liste = liste.slice().sort(function (a, b) { return a.prix - b.prix; });
    if (tri.value === "desc") liste = liste.slice().sort(function (a, b) { return b.prix - a.prix; });
    afficherProduits("liste-produits", liste, "image");
    compteur.textContent = liste.length + (liste.length > 1 ? " produits" : " produit");
    filtres.querySelectorAll("button").forEach(function (b) {
      b.classList.toggle("actif", b.dataset.cat === actif);
    });
  }

  categories.forEach(function (c) {
    const b = el("button", "chip", c);
    b.type = "button";
    b.dataset.cat = c;
    b.addEventListener("click", function () { actif = c; rendre(); });
    filtres.appendChild(b);
  });
  tri.addEventListener("change", rendre);
  rendre();
}

/* ====== PAGE PANIER ====== */
function cellule(contenu) {
  const td = document.createElement("td");
  if (typeof contenu === "string") td.textContent = contenu;
  else td.appendChild(contenu);
  return td;
}

function boutonAction(texte, libelle, action) {
  const b = document.createElement("button");
  b.type = "button";
  b.className = "btn-qte";
  b.textContent = texte;
  b.setAttribute("aria-label", libelle);
  b.addEventListener("click", action);
  return b;
}

function afficherPanier() {
  const corps = document.getElementById("lignes-panier");
  if (!corps) return;
  corps.textContent = "";

  const lignes = lignesValides();
  document.getElementById("panier-vide").hidden = lignes.length > 0;
  document.getElementById("panier-contenu").hidden = lignes.length === 0;

  lignes.forEach(function (l) {
    const tr = document.createElement("tr");

    const blocQte = document.createElement("span");
    blocQte.className = "qte";
    const nombre = document.createElement("span");
    nombre.textContent = l.qte;
    blocQte.append(
      boutonAction("−", "Diminuer la quantité", function () { changerQuantite(l.id, l.taille, -1); }),
      nombre,
      boutonAction("+", "Augmenter la quantité", function () { changerQuantite(l.id, l.taille, 1); })
    );

    tr.append(
      cellule(l.produit.nom),
      cellule(String(l.taille)),
      cellule(blocQte),
      cellule((l.qte * l.produit.prix) + " DH"),
      cellule(boutonAction("Supprimer", "Retirer " + l.produit.nom + " du panier", function () { supprimerLigne(l.id, l.taille); }))
    );
    corps.appendChild(tr);
  });

  document.getElementById("total").textContent = totalPanier() + " DH";
}

const LIBELLES_PAIEMENT = {
  livraison: "à la livraison",
  virement: "virement bancaire",
  mobile: "portefeuille mobile (Orange Money, Inwi Money, Cash Plus...)"
};

let clientDB = null;
function clientSupabase() {
  if (clientDB) return clientDB;
  const configure = SUPABASE_URL.indexOf("VOTRE") === -1 && SUPABASE_CLE.indexOf("VOTRE") === -1;
  if (!configure || !window.supabase) return null;
  clientDB = window.supabase.createClient(SUPABASE_URL, SUPABASE_CLE);
  return clientDB;
}

function construireMessage(client, lignes, numero, mode, total) {
  const detail = lignes.map(function (l) {
    return "- " + l.produit.nom + ", pointure " + l.taille + " x" + l.qte + " = " + (l.qte * l.produit.prix) + " DH";
  });
  return ["Commande " + numero, ""]
    .concat(detail)
    .concat([
      "",
      "Total : " + total + " DH",
      "Paiement : " + LIBELLES_PAIEMENT[mode],
      "",
      "Nom : " + client.nom,
      "Téléphone : " + client.tel,
      "Ville : " + client.ville,
      "Adresse : " + client.adresse
    ])
    .join("\n");
}

function consignesPaiement(mode, total, numero) {
  if (mode === "virement") {
    return "Faites un virement de " + total + " DH à " + PAIEMENT.titulaire + " (RIB : " + PAIEMENT.rib +
      "). Indiquez " + numero + " en motif, puis envoyez-nous le reçu sur WhatsApp. " +
      "La commande est expédiée dès réception du virement.";
  }
  if (mode === "mobile") {
    return "Envoyez " + total + " DH au " + PAIEMENT.mobile + " (" + PAIEMENT.titulaire + ") avec Orange Money, " +
      "Inwi Money, Cash Plus ou l'application de votre banque. Indiquez " + numero + " en motif, " +
      "puis envoyez-nous la capture d'écran sur WhatsApp.";
  }
  return "Vous réglerez " + total + " DH en espèces à la réception de votre commande.";
}

function afficherErreur(texte) {
  const zone = document.getElementById("erreur-commande");
  zone.textContent = texte;
  zone.hidden = !texte;
}

async function validerCommande(evenement) {
  evenement.preventDefault();
  afficherErreur("");

  const formulaire = evenement.target;
  const f = formulaire.elements;
  const client = {
    nom: f["nom"].value.trim(),
    tel: f["tel"].value.trim(),
    ville: f["ville"].value.trim(),
    adresse: f["adresse"].value.trim()
  };
  const lignes = lignesValides();

  if (lignes.length === 0) {
    afficherErreur("Votre panier est vide.");
    return;
  }
  if (client.nom.length < 3) {
    afficherErreur("Entrez votre nom complet.");
    f["nom"].focus();
    return;
  }
  // Numéro marocain : 06/07/05 xx xx xx xx ou +212 6/7/5 ...
  const telPropre = client.tel.replace(/[\s.\-]/g, "");
  if (!/^(\+212|0)[5-7]\d{8}$/.test(telPropre)) {
    afficherErreur("Numéro de téléphone invalide. Exemple : 06 12 34 56 78");
    f["tel"].focus();
    return;
  }
  if (client.ville.length < 2) {
    afficherErreur("Entrez votre ville.");
    f["ville"].focus();
    return;
  }
  if (client.adresse.length < 8) {
    afficherErreur("Entrez votre adresse complète de livraison.");
    f["adresse"].focus();
    return;
  }

  const choisi = formulaire.querySelector('input[name="paiement"]:checked');
  const mode = choisi && LIBELLES_PAIEMENT[choisi.value] ? choisi.value : "livraison";
  const bouton = formulaire.querySelector('button[type="submit"]');
  bouton.disabled = true;
  bouton.textContent = "Enregistrement…";

  let numero;
  let total = totalPanier();
  const db = clientSupabase();
  try {
    if (db) {
      // Enregistrement dans Supabase : le total est recalculé côté serveur
      const reponse = await db.rpc("creer_commande", {
        p_nom: client.nom,
        p_telephone: telPropre,
        p_ville: client.ville,
        p_adresse: client.adresse,
        p_mode: mode,
        p_lignes: lignes.map(function (l) { return { produit_id: l.id, taille: l.taille, quantite: l.qte }; })
      });
      if (reponse.error) throw reponse.error;
      numero = reponse.data.numero;
      total = Number(reponse.data.total);
    } else {
      // Supabase pas encore configuré : la commande n'est envoyée que par WhatsApp
      numero = "CM-" + String(Date.now()).slice(-6);
    }
  } catch (e) {
    afficherErreur("La commande n'a pas pu être enregistrée. Vérifiez votre connexion et réessayez.");
    bouton.disabled = false;
    bouton.textContent = "Valider ma commande";
    return;
  }

  const message = construireMessage(client, lignes, numero, mode, total);
  document.getElementById("conf-numero").textContent = numero;
  document.getElementById("conf-consignes").textContent = consignesPaiement(mode, total, numero);
  const lienWhatsApp = document.getElementById("lien-whatsapp");
  if (NUMERO_WHATSAPP === "212600000000") {
    // Numéro d'exemple : on n'envoie surtout pas les données du client à un numéro inconnu
    const bloc = lienWhatsApp.parentNode;
    if (bloc.previousElementSibling) bloc.previousElementSibling.hidden = true;
    bloc.hidden = true;
  } else {
    lienWhatsApp.href = "https://wa.me/" + NUMERO_WHATSAPP + "?text=" + encodeURIComponent(message);
  }
  document.getElementById("panier-contenu").hidden = true;
  document.getElementById("confirmation").hidden = false;
  sauverPanier([]);
}

// Tant que les infos de paiement sont les valeurs d'exemple, ces modes ne sont pas proposés aux clients
function masquerModesNonConfigures() {
  const titulaireExemple = PAIEMENT.titulaire.indexOf("Nom Prénom") === 0;
  const aMasquer = [];
  if (titulaireExemple || PAIEMENT.rib.indexOf("000 000") === 0) aMasquer.push("virement");
  if (titulaireExemple || PAIEMENT.mobile === "06 00 00 00 00") aMasquer.push("mobile");
  aMasquer.forEach(function (mode) {
    const radio = document.querySelector('input[name="paiement"][value="' + mode + '"]');
    if (radio && radio.parentNode) radio.parentNode.remove();
  });
}

/* ====== INITIALISATION ====== */
(function init() {
  majBadge();

  // Clic sur l'icône du panier : ouvre la page panier
  document.querySelectorAll(".cart:not(a)").forEach(function (el) {
    el.style.cursor = "pointer";
    el.setAttribute("role", "link");
    el.setAttribute("tabindex", "0");
    el.setAttribute("aria-label", "Voir le panier");
    el.addEventListener("click", function () { window.location.href = "panier.html"; });
    el.addEventListener("keydown", function (e) {
      if (e.key === "Enter") window.location.href = "panier.html";
    });
  });

  masquerModesNonConfigures();
  afficherPanier();
  initBoutique();

  const formulaire = document.getElementById("form-commande");
  if (formulaire) formulaire.addEventListener("submit", validerCommande);
})();
