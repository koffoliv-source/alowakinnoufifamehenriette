// Indique au CSS que le JavaScript fonctionne (sinon le contenu reste visible)
document.documentElement.classList.add("js");

// --- 1. Menu mobile ---
const boutonMenu = document.getElementById("bouton-menu");
const liensMenu = document.getElementById("liens-menu");
const tousLesLiens = document.querySelectorAll(".liens-menu a");

boutonMenu.addEventListener("click", function () {
  liensMenu.classList.toggle("actif");
  const menuOuvert = liensMenu.classList.contains("actif");
  boutonMenu.setAttribute("aria-expanded", menuOuvert);
});

tousLesLiens.forEach(function (lien) {
  lien.addEventListener("click", function () {
    liensMenu.classList.remove("actif");
    boutonMenu.setAttribute("aria-expanded", "false");
  });
});

// --- 2. Mettre en évidence le lien actif pendant le défilement ---
const sections = document.querySelectorAll("main section[id]");

window.addEventListener("scroll", function () {
  const positionDefilement = window.scrollY + 140;

  sections.forEach(function (section) {
    const hautSection = section.offsetTop;
    const hauteurSection = section.offsetHeight;
    const idSection = section.getAttribute("id");

    if (positionDefilement >= hautSection && positionDefilement < hautSection + hauteurSection) {
      tousLesLiens.forEach(function (lien) {
        lien.classList.remove("lien-actif");
        if (lien.getAttribute("href") === "#" + idSection) {
          lien.classList.add("lien-actif");
        }
      });
    }
  });
});

// --- 3. Apparition douce des sections au défilement ---
const sectionsAnimees = document.querySelectorAll(".section-animee");

if ("IntersectionObserver" in window) {
  const observateur = new IntersectionObserver(function (entrees) {
    entrees.forEach(function (entree) {
      if (entree.isIntersecting) {
        entree.target.classList.add("visible");
      }
    });
  }, { threshold: 0, rootMargin: "0px 0px -5% 0px" });

  sectionsAnimees.forEach(function (section) {
    observateur.observe(section);
  });
} else {
  // Si le navigateur est très ancien, on affiche tout directement
  sectionsAnimees.forEach(function (section) {
    section.classList.add("visible");
  });
}

// --- 4. Gestion élégante des emplacements photos réservés ---
const imagesReservees = document.querySelectorAll(".image-reservee");

imagesReservees.forEach(function (image) {
  const placeholder = image.nextElementSibling;

  function afficherPhoto() {
    image.style.display = "block";
    if (placeholder) {
      placeholder.style.display = "none";
    }
  }

  function afficherEmplacementReserve() {
    image.style.display = "none";
    if (placeholder) {
      placeholder.style.display = "flex";
    }
  }

  if (image.complete) {
    if (image.naturalWidth > 0) {
      afficherPhoto();
    } else {
      afficherEmplacementReserve();
    }
  } else {
    image.addEventListener("load", afficherPhoto);
    image.addEventListener("error", afficherEmplacementReserve);
  }
});

// --- 5. Filtres interactifs de la section Projets ---
const boutonsFiltre = document.querySelectorAll(".bouton-filtre");
const cartesProjet = document.querySelectorAll(".carte-projet");

boutonsFiltre.forEach(function (bouton) {
  bouton.addEventListener("click", function () {
    boutonsFiltre.forEach(function (b) {
      b.classList.remove("actif");
    });
    bouton.classList.add("actif");

    const categorieChoisie = bouton.getAttribute("data-filtre");

    cartesProjet.forEach(function (carte) {
      const categorieCarte = carte.getAttribute("data-categorie");

      if (categorieChoisie === "tous" || categorieCarte === categorieChoisie) {
        carte.classList.remove("cache");
      } else {
        carte.classList.add("cache");
      }
    });
  });
});

// --- 6. Copier l'adresse e-mail en un clic ---
const boutonCopierEmail = document.getElementById("bouton-copier-email");
const messageCopie = document.getElementById("message-copie");

if (boutonCopierEmail) {
  boutonCopierEmail.addEventListener("click", function () {
    const adresseEmail = "alowakinnouhenriette90@gmail.com";

    if (!navigator.clipboard) {
      messageCopie.textContent = "E-mail : " + adresseEmail;
      return;
    }

    navigator.clipboard.writeText(adresseEmail).then(function () {
      messageCopie.textContent = "Adresse e-mail copiée dans le presse-papiers !";
    }).catch(function () {
      messageCopie.textContent = "E-mail : " + adresseEmail;
    });
  });
}

// --- 7. Formulaire de contact sans serveur (ouverture de la messagerie) ---
const formulaireContact = document.getElementById("formulaire-contact");
const statutFormulaire = document.getElementById("statut-formulaire");

if (formulaireContact) {
  formulaireContact.addEventListener("submit", function (evenement) {
    evenement.preventDefault();

    const nom = document.getElementById("nom").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (nom === "" || email === "" || message === "") {
      statutFormulaire.textContent = "Merci de remplir tous les champs.";
      return;
    }

    const sujet = encodeURIComponent("Contact depuis le portfolio - " + nom);
    const corps = encodeURIComponent(
      "Nom : " + nom + "\nE-mail : " + email + "\n\nMessage :\n" + message
    );

    window.location.href = "mailto:alowakinnouhenriette90@gmail.com?subject=" + sujet + "&body=" + corps;
    statutFormulaire.textContent = "Votre application de messagerie va s'ouvrir pour finaliser l'envoi.";
    formulaireContact.reset();
  });
}
// --- 8. Carrousels de cartes (attestations, aventures, terrain) ---
const mouvementReduit = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const comportementDefilement = mouvementReduit ? "auto" : "smooth";

document.querySelectorAll("[data-carrousel]").forEach(function (carrousel) {
  const piste = carrousel.querySelector(".carrousel-piste");
  const cartes = Array.from(piste.children);
  const libelle = carrousel.getAttribute("data-label") || "";

  // Barre du haut : compteur + flèches
  const entete = document.createElement("div");
  entete.className = "carrousel-entete";
  entete.innerHTML =
    '<p class="carrousel-compteur" aria-live="polite">' +
    '<strong class="cc-courant">1</strong> / <span class="cc-total">' + cartes.length + "</span></p>" +
    '<div class="carrousel-boutons">' +
    '<button type="button" class="carrousel-bouton cc-prec" aria-label="Carte précédente : ' + libelle + '">&#8592;</button>' +
    '<button type="button" class="carrousel-bouton cc-suiv" aria-label="Carte suivante : ' + libelle + '">&#8594;</button>' +
    "</div>";
  carrousel.insertBefore(entete, piste);

  // Barre de progression sous les cartes
  const barre = document.createElement("div");
  barre.className = "carrousel-progression";
  barre.setAttribute("aria-hidden", "true");
  barre.innerHTML = "<span></span>";
  carrousel.appendChild(barre);

  const courant = entete.querySelector(".cc-courant");
  const precedent = entete.querySelector(".cc-prec");
  const suivant = entete.querySelector(".cc-suiv");
  const remplissage = barre.querySelector("span");

  function largeurPas() {
    const ecart = parseFloat(getComputedStyle(piste).columnGap) || 20;
    return cartes[0].getBoundingClientRect().width + ecart;
  }

  function miseAJour() {
    const maximum = piste.scrollWidth - piste.clientWidth;
    const position = piste.scrollLeft;

    carrousel.classList.toggle("tient-en-entier", maximum <= 4);

    let index = Math.round(position / largeurPas());
    if (maximum - position < 4) { index = cartes.length - 1; }
    courant.textContent = Math.min(Math.max(index, 0) + 1, cartes.length);

    remplissage.style.width = (maximum > 0 ? (position / maximum) * 100 : 100) + "%";
    precedent.disabled = position <= 2;
    suivant.disabled = maximum - position <= 2;
  }

  function deplacer(sens) {
    piste.scrollBy({ left: sens * largeurPas(), behavior: comportementDefilement });
  }

  precedent.addEventListener("click", function () { deplacer(-1); });
  suivant.addEventListener("click", function () { deplacer(1); });

  // Flèches du clavier quand la piste a le focus
  piste.addEventListener("keydown", function (evenement) {
    if (evenement.key === "ArrowRight") { evenement.preventDefault(); deplacer(1); }
    if (evenement.key === "ArrowLeft") { evenement.preventDefault(); deplacer(-1); }
  });

  // Mise à jour fluide pendant le défilement
  let attente = false;
  piste.addEventListener("scroll", function () {
    if (attente) { return; }
    attente = true;
    requestAnimationFrame(function () { miseAJour(); attente = false; });
  }, { passive: true });
  window.addEventListener("resize", miseAJour);

  // Glisser à la souris (sur téléphone, le doigt suffit)
  let enGlisse = false;
  let aBouge = false;
  let departX = 0;
  let departDefilement = 0;

  piste.addEventListener("pointerdown", function (evenement) {
    if (evenement.pointerType !== "mouse" || evenement.button !== 0) { return; }
    enGlisse = true;
    aBouge = false;
    departX = evenement.clientX;
    departDefilement = piste.scrollLeft;
  });

  window.addEventListener("pointermove", function (evenement) {
    if (!enGlisse) { return; }
    const ecart = evenement.clientX - departX;
    if (!aBouge && Math.abs(ecart) > 6) {
      aBouge = true;
      piste.classList.add("glisse");
    }
    if (aBouge) { piste.scrollLeft = departDefilement - ecart; }
  });

  window.addEventListener("pointerup", function () {
    if (!enGlisse) { return; }
    enGlisse = false;
    piste.classList.remove("glisse");
  });

  // Un glissé ne doit pas ouvrir la visionneuse
  piste.addEventListener("click", function (evenement) {
    if (aBouge) {
      evenement.stopPropagation();
      evenement.preventDefault();
      aBouge = false;
    }
  }, true);

  piste.addEventListener("dragstart", function (evenement) { evenement.preventDefault(); });

  miseAJour();
});

// --- 9. Visionneuse : cliquer sur une photo pour l'agrandir ---
const visionneuse = document.createElement("dialog");
visionneuse.className = "visionneuse";
visionneuse.setAttribute("aria-label", "Agrandissement de la photo");
visionneuse.innerHTML =
  '<button type="button" class="visionneuse-fermer" aria-label="Fermer l\'agrandissement">&times;</button>' +
  '<button type="button" class="visionneuse-nav vn-prec" aria-label="Photo précédente">&#8592;</button>' +
  '<figure><img alt=""><figcaption></figcaption></figure>' +
  '<button type="button" class="visionneuse-nav vn-suiv" aria-label="Photo suivante">&#8594;</button>';
document.body.appendChild(visionneuse);

const vnImage = visionneuse.querySelector("img");
const vnLegende = visionneuse.querySelector("figcaption");
const vnPrec = visionneuse.querySelector(".vn-prec");
const vnSuiv = visionneuse.querySelector(".vn-suiv");
let groupePhotos = [];
let positionPhoto = 0;

function afficherPhoto(index) {
  positionPhoto = (index + groupePhotos.length) % groupePhotos.length;
  const source = groupePhotos[positionPhoto];
  vnImage.src = source.currentSrc || source.src;
  vnImage.alt = source.alt;
  vnLegende.textContent = source.alt;
  if (groupePhotos.length > 1) {
    const compteur = document.createElement("span");
    compteur.className = "visionneuse-compteur";
    compteur.textContent = (positionPhoto + 1) + " / " + groupePhotos.length;
    vnLegende.appendChild(compteur);
  }
}

function ouvrirVisionneuse(image) {
  const conteneur = image.closest("[data-carrousel], .carte-projet, .defile");
  groupePhotos = conteneur
    ? Array.from(conteneur.querySelectorAll(".cadre-media img")).filter(function (i) { return i.naturalWidth > 0; })
    : [image];
  const multiple = groupePhotos.length > 1;
  vnPrec.style.display = multiple ? "" : "none";
  vnSuiv.style.display = multiple ? "" : "none";
  afficherPhoto(Math.max(groupePhotos.indexOf(image), 0));
  document.documentElement.classList.add("visionneuse-ouverte");
  if (!visionneuse.open) { visionneuse.showModal(); }
}

document.addEventListener("click", function (evenement) {
  const image = evenement.target.closest(".cadre-media img");
  if (image && image.naturalWidth > 0 && typeof visionneuse.showModal === "function") {
    ouvrirVisionneuse(image);
  }
});

vnPrec.addEventListener("click", function () { afficherPhoto(positionPhoto - 1); });
vnSuiv.addEventListener("click", function () { afficherPhoto(positionPhoto + 1); });
visionneuse.querySelector(".visionneuse-fermer").addEventListener("click", function () { visionneuse.close(); });

visionneuse.addEventListener("click", function (evenement) {
  if (evenement.target === visionneuse) { visionneuse.close(); }
});

visionneuse.addEventListener("keydown", function (evenement) {
  if (groupePhotos.length < 2) { return; }
  if (evenement.key === "ArrowLeft") { afficherPhoto(positionPhoto - 1); }
  if (evenement.key === "ArrowRight") { afficherPhoto(positionPhoto + 1); }
});

visionneuse.addEventListener("close", function () {
  document.documentElement.classList.remove("visionneuse-ouverte");
});

// --- 10. Barre de progression de lecture + bouton « retour en haut » ---
const barreProgression = document.getElementById("progression");
const boutonRetourHaut = document.getElementById("retour-haut");

function majProgressionPage() {
  const racine = document.documentElement;
  const maximum = racine.scrollHeight - racine.clientHeight;
  if (barreProgression) {
    barreProgression.style.transform = "scaleX(" + (maximum > 0 ? window.scrollY / maximum : 0) + ")";
  }
  if (boutonRetourHaut) {
    boutonRetourHaut.classList.toggle("visible", window.scrollY > 700);
  }
}

let attenteProgression = false;
window.addEventListener("scroll", function () {
  if (attenteProgression) { return; }
  attenteProgression = true;
  requestAnimationFrame(function () { majProgressionPage(); attenteProgression = false; });
}, { passive: true });
majProgressionPage();

if (boutonRetourHaut) {
  boutonRetourHaut.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: comportementDefilement });
  });
}

// --- 11. Défilé horizontal épinglé : le défilement vertical fait avancer les cartes ---
(function () {
  const NS = "http://www.w3.org/2000/svg";
  const sansAnimation = window.matchMedia("(prefers-reduced-motion: reduce)");
  const petitEcran = window.matchMedia("(max-width: 820px)");
  const enteteSite = document.querySelector(".entete");
  const liste = [];

  function el(nom, classe, texte) {
    const n = document.createElement(nom);
    if (classe) { n.className = classe; }
    if (texte) { n.textContent = texte; }
    return n;
  }

  function svg(nom, attributs) {
    const n = document.createElementNS(NS, nom);
    Object.keys(attributs || {}).forEach(function (k) { n.setAttribute(k, attributs[k]); });
    return n;
  }

  // Transforme chaque <li> de la frise en carte colorée
  function cartesDepuisFrise(source, type) {
    return Array.from(source.children).map(function (li, i) {
      const carte = el("article", "d-texte");
      const date = li.querySelector(".date-frise");
      const titre = li.querySelector("strong");
      carte.appendChild(el("span", "d-etiquette", date ? date.textContent : (type === "experience" ? "Expérience " + String(i + 1).padStart(2, "0") : "")));
      carte.appendChild(el("h4", "", titre ? titre.textContent : ""));
      li.querySelectorAll("p").forEach(function (p) { carte.appendChild(el("p", "", p.textContent)); });
      if (!carte.firstChild.textContent) { carte.removeChild(carte.firstChild); }
      return carte;
    });
  }

  function construire(source) {
    const type = source.getAttribute("data-defile-type");
    const etiquette = source.getAttribute("data-defile-label") || "";
    let contenus;
    let hote;

    if (type === "media") {
      contenus = Array.from(source.querySelector(".carrousel-piste").children);
      hote = source;
      contenus.forEach(function (c) {
        c.querySelectorAll("img[loading=lazy]").forEach(function (im) { im.loading = "eager"; });
      });
      source.querySelector(".carrousel-piste").hidden = true;
    } else {
      contenus = cartesDepuisFrise(source, type);
      const photo = source.previousElementSibling;
      if (photo && photo.classList.contains("illustration-labo-grille")) {
        contenus.unshift(photo);
        photo.querySelectorAll("img[loading=lazy]").forEach(function (im) { im.loading = "eager"; });
      }
      hote = document.createElement("div");
      source.parentNode.insertBefore(hote, source);
      source.hidden = true;
    }

    const defile = el("div", "defile natif" + (type === "media" ? "" : " defile-texte"));
    defile.setAttribute("role", "region");
    defile.setAttribute("aria-label", etiquette);
    defile.setAttribute("data-photos", "");
    const scene = el("div", "d-scene");
    const entete = el("div", "d-entete");
    const compteur = el("p", "d-compteur");
    compteur.setAttribute("aria-live", "off");
    const indice = el("span", "d-indice");
    entete.appendChild(compteur);
    entete.appendChild(indice);
    const vue = el("div", "d-vue");
    const rail = el("div", "d-rail");
    const vague = svg("svg", { "class": "d-vague", "aria-hidden": "true" });
    const defs = svg("defs");
    const degrade = svg("linearGradient", { id: "d-degrade-" + liste.length, gradientUnits: "userSpaceOnUse", x1: "0", y1: "0", x2: "1", y2: "0" });
    [["0", "#D88FA3"], ["0.5", "#9E3B5A"], ["1", "#2E1824"]].forEach(function (a) {
      degrade.appendChild(svg("stop", { offset: a[0], "stop-color": a[1] }));
    });
    defs.appendChild(degrade);
    vague.appendChild(defs);
    const traceFond = svg("path", { "class": "d-trace-fond" });
    const trace = svg("path", { "class": "d-trace", stroke: "url(#d-degrade-" + liste.length + ")" });
    vague.appendChild(traceFond);
    vague.appendChild(trace);
    const piste = el("div", "d-piste");

    contenus.forEach(function (c) {
      const item = el("div", "d-item");
      item.appendChild(c);
      piste.appendChild(item);
    });

    rail.appendChild(vague);
    rail.appendChild(piste);
    vue.appendChild(rail);
    scene.appendChild(entete);
    scene.appendChild(vue);
    const barre = el("div", "d-barre");
    const barreInterne = el("span");
    barre.appendChild(barreInterne);
    scene.appendChild(barre);
    defile.appendChild(scene);
    hote.appendChild(defile);

    const etat = {
      defile: defile, scene: scene, vue: vue, rail: rail, vague: vague, trace: trace, traceFond: traceFond,
      piste: piste, degrade: degrade, items: Array.from(piste.children), noeuds: [], xs: [], longueur: 0,
      compteur: compteur, indice: indice, barre: barreInterne, epingle: false, trajet: 0, total: 0, haut: 0
    };
    liste.push(etat);
    return etat;
  }

  function courbe(points) {
    // Courbe douce passant par tous les points (Catmull-Rom → Bézier)
    let d = "M " + points[0][0] + " " + points[0][1];
    for (let i = 0; i < points.length - 1; i++) {
      const p0 = points[i - 1] || points[i];
      const p1 = points[i];
      const p2 = points[i + 1];
      const p3 = points[i + 2] || p2;
      const c1x = p1[0] + (p2[0] - p0[0]) / 6;
      const c1y = p1[1] + (p2[1] - p0[1]) / 6;
      const c2x = p2[0] - (p3[0] - p1[0]) / 6;
      const c2y = p2[1] - (p3[1] - p1[1]) / 6;
      d += " C " + c1x + " " + c1y + ", " + c2x + " " + c2y + ", " + p2[0] + " " + p2[1];
    }
    return d;
  }

  function dessiner(e) {
    const largeur = e.rail.scrollWidth;
    e.vague.setAttribute("width", largeur);
    const hautPiste = parseFloat(getComputedStyle(e.piste).paddingTop) || 112;
    e.vague.setAttribute("height", hautPiste - 2);
    e.vague.setAttribute("viewBox", "0 0 " + largeur + " " + (hautPiste - 2));
    while (e.vague.childNodes.length > 3) { e.vague.removeChild(e.vague.lastChild); }
    e.noeuds = [];
    e.xs = [];
    const points = [[0, hautPiste * 0.46]];
    e.items.forEach(function (item, i) {
      const x = item.offsetLeft + 30;
      const y = i % 2 === 0 ? hautPiste * 0.55 : hautPiste * 0.23;
      e.xs.push(x);
      points.push([x, y]);
      const g = svg("g", { "class": "d-noeud" });
      const style = getComputedStyle(item);
      g.style.setProperty("--c", style.getPropertyValue("--c"));
      g.style.setProperty("--t", style.getPropertyValue("--t"));
      g.appendChild(svg("line", { "class": "d-tige", x1: x, y1: y, x2: x, y2: hautPiste }));
      g.appendChild(svg("circle", { cx: x, cy: y, r: 13 }));
      const t = svg("text", { x: x, y: y });
      t.textContent = String(i + 1).padStart(2, "0");
      g.appendChild(t);
      e.vague.appendChild(g);
      e.noeuds.push(g);
    });
    points.push([largeur, hautPiste * 0.46]);
    const d = courbe(points);
    e.trace.setAttribute("d", d);
    e.traceFond.setAttribute("d", d);
    e.longueur = e.trace.getTotalLength();
    e.trace.style.strokeDasharray = e.longueur;
    e.degrade.setAttribute("x2", largeur);
    e.largeur = largeur;
  }

  function longueurAuX(e, x) {
    let bas = 0, haut = e.longueur;
    for (let k = 0; k < 18; k++) {
      const milieu = (bas + haut) / 2;
      if (e.trace.getPointAtLength(milieu).x < x) { bas = milieu; } else { haut = milieu; }
    }
    return haut;
  }

  function mettreAJourTrace(e, xFin, progression) {
    e.trace.style.strokeDashoffset = e.longueur - longueurAuX(e, xFin);
    let actifs = 0;
    e.noeuds.forEach(function (n, i) {
      const actif = e.xs[i] <= xFin;
      n.classList.toggle("actif", actif);
      if (actif) { actifs++; }
    });
    const total = e.items.length;
    const courant = Math.max(1, Math.min(total, actifs));
    e.compteur.innerHTML = "<strong>" + String(courant).padStart(2, "0") + "</strong> / " + String(total).padStart(2, "0");
    e.barre.style.width = (progression * 100) + "%";
  }

  function hauteurEntete() {
    return enteteSite ? enteteSite.getBoundingClientRect().height : 76;
  }

  function mesurer(e) {
    const peutEpingler = !sansAnimation.matches;
    e.defile.style.height = "";
    e.defile.style.setProperty("--haut-entete", hauteurEntete() + "px");
    e.defile.classList.toggle("natif", !peutEpingler);
    e.rail.style.transform = "";
    e.vue.scrollLeft = 0;
    dessiner(e);
    e.epingle = false;

    if (peutEpingler) {
      const hautScene = e.scene.offsetHeight;
      const disponible = window.innerHeight - hauteurEntete() - 16;
      const trajet = e.largeur - e.vue.clientWidth;
      if (hautScene <= disponible && trajet > 360) {
        e.epingle = true;
        e.trajet = trajet;
        e.rythme = 0.75;
        e.defile.style.height = (trajet * e.rythme + hautScene) + "px";
        e.indice.textContent = "Faites défiler vers le bas ↓";
      } else {
        e.defile.classList.add("natif");
      }
    }
    if (!e.epingle) { e.indice.textContent = "Faites glisser →"; }
    mettre(e);
  }

  function mettre(e) {
    if (e.epingle) {
      const rect = e.defile.getBoundingClientRect();
      const hautScene = e.scene.offsetHeight;
      const parcouru = -(rect.top - (hauteurEntete() + 8));
      const p = Math.max(0, Math.min(1, parcouru / Math.max(1, e.defile.offsetHeight - hautScene)));
      e.rail.style.transform = "translate3d(" + (-p * e.trajet) + "px,0,0)";
      const vw = e.vue.clientWidth;
      mettreAJourTrace(e, p * e.trajet + vw * (0.3 + 0.7 * p), p);
    } else {
      const max = Math.max(1, e.largeur - e.vue.clientWidth);
      const p = Math.max(0, Math.min(1, e.vue.scrollLeft / max));
      mettreAJourTrace(e, e.vue.scrollLeft + e.vue.clientWidth * (0.3 + 0.7 * p), p);
    }
  }

  const sources = document.querySelectorAll("[data-defile]");
  if (!sources.length) { return; }
  sources.forEach(function (s) { construire(s); });

  let attente = false;
  function surDefilement() {
    if (attente) { return; }
    attente = true;
    requestAnimationFrame(function () {
      liste.forEach(function (e) { if (e.epingle) { mettre(e); } });
      attente = false;
    });
  }
  window.addEventListener("scroll", surDefilement, { passive: true });

  liste.forEach(function (e) {
    e.vue.addEventListener("scroll", function () { if (!e.epingle) { mettre(e); } }, { passive: true });
  });

  let minuterie;
  function toutRemesurer() {
    clearTimeout(minuterie);
    minuterie = setTimeout(function () { liste.forEach(mesurer); }, 120);
  }
  let largeurPrecedente = window.innerWidth;
  window.addEventListener("resize", function () {
    // Sur mobile, la barre d'adresse qui se masque change la hauteur : on ignore ce cas
    if (window.innerWidth === largeurPrecedente) { return; }
    largeurPrecedente = window.innerWidth;
    toutRemesurer();
  });
  window.addEventListener("load", toutRemesurer);
  sansAnimation.addEventListener && sansAnimation.addEventListener("change", toutRemesurer);
  if (document.fonts && document.fonts.ready) { document.fonts.ready.then(toutRemesurer); }
  if ("ResizeObserver" in window) {
    const obs = new ResizeObserver(toutRemesurer);
    liste.forEach(function (e) { obs.observe(e.rail); });
  }
  liste.forEach(mesurer);
})();

// --- 12. Projets & missions : cartes empilées (la suivante glisse par-dessus) ---
(function () {
  const grille = document.querySelector(".pile-projets");
  if (!grille) { return; }
  const sansAnimation = window.matchMedia("(prefers-reduced-motion: reduce)");
  const enteteSite = document.querySelector(".entete");

  const suivi = document.createElement("div");
  suivi.className = "pile-suivi";
  suivi.setAttribute("aria-hidden", "true");
  const compteur = document.createElement("span");
  compteur.className = "pile-compteur";
  const segments = document.createElement("span");
  segments.className = "pile-segments";
  suivi.appendChild(compteur);
  suivi.appendChild(segments);
  grille.insertBefore(suivi, grille.firstChild);

  let cartes = [];
  let hautes = [];

  function visibles() {
    return Array.from(grille.querySelectorAll(".carte-projet")).filter(function (c) {
      return !c.classList.contains("cache");
    });
  }

  function mesurer() {
    const hEntete = enteteSite ? enteteSite.getBoundingClientRect().height : 76;
    const actif = !sansAnimation.matches;
    grille.classList.toggle("pile", actif);
    suivi.style.display = actif ? "" : "none";
    suivi.style.top = (hEntete + 8) + "px";
    const base = hEntete + 8 + 34 + 14;
    cartes = visibles();
    if (segments.children.length !== cartes.length) {
      segments.innerHTML = "";
      cartes.forEach(function () { segments.appendChild(document.createElement("i")); });
    }
    hautes = [];
    cartes.forEach(function (carte, i) {
      carte.style.top = "";
      if (!actif) { return; }
      const decalage = Math.min(i, 3) * 14;
      const dispo = window.innerHeight - 16;
      const haut = Math.min(base + decalage, dispo - carte.offsetHeight);
      carte.style.top = haut + "px";
      hautes.push(haut);
    });
    mettreAJour();
  }

  function mettreAJour() {
    if (!cartes.length) { return; }
    let courant = 1;
    if (!sansAnimation.matches) {
      cartes.forEach(function (carte, i) {
        if (carte.getBoundingClientRect().top <= (hautes[i] || 0) + 40) { courant = i + 1; }
      });
    }
    compteur.innerHTML = "<strong>" + String(courant).padStart(2, "0") + "</strong> / " + String(cartes.length).padStart(2, "0");
    Array.from(segments.children).forEach(function (s, i) {
      s.classList.toggle("on", i < courant);
      if (cartes[i]) { s.style.setProperty("--c", getComputedStyle(cartes[i]).getPropertyValue("--c")); }
    });
  }

  let attente = false;
  window.addEventListener("scroll", function () {
    if (attente) { return; }
    attente = true;
    requestAnimationFrame(function () { mettreAJour(); attente = false; });
  }, { passive: true });

  let minuterie;
  function plusTard() { clearTimeout(minuterie); minuterie = setTimeout(mesurer, 100); }
  window.addEventListener("resize", plusTard);
  window.addEventListener("load", plusTard);
  if (document.fonts && document.fonts.ready) { document.fonts.ready.then(plusTard); }
  new MutationObserver(plusTard).observe(grille, { attributes: true, subtree: true, attributeFilter: ["class"] });
  if ("ResizeObserver" in window) {
    const obs = new ResizeObserver(plusTard);
    grille.querySelectorAll(".carte-projet").forEach(function (c) { obs.observe(c); });
  }
  mesurer();
})();
