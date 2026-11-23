// Affiche les produits définis dans config.js. Pas besoin de modifier ce fichier.
(function () {
  const B = BOUTIQUE;
  const euro = (n) => n.toFixed(2).replace(".", ",") + " €";

  function acheter(lien) {
    if (lien) { window.location.href = lien; return; }
    const t = document.getElementById("toast");
    t.textContent = "Bientôt disponible ! Écrivez-nous à " + B.email + " pour commander.";
    t.classList.add("visible");
    setTimeout(() => t.classList.remove("visible"), 4000);
  }

  // Produits
  const grille = document.getElementById("grille-produits");
  B.produits.forEach((p) => {
    const remise = p.prixBarre ? Math.round((1 - p.prix / p.prixBarre) * 100) : 0;
    const carte = document.createElement("article");
    carte.className = "carte";
    carte.innerHTML = `
      <div class="carte-img">
        ${p.badge ? `<span class="badge">${p.badge}</span>` : ""}
        ${remise ? `<span class="remise">-${remise} %</span>` : ""}
        <img class="img-principale" src="${p.images[0]}" alt="${p.nom}" loading="lazy" width="900" height="900">
      </div>
      ${p.images.length > 1 ? `<div class="miniatures">${p.images.map((src, i) =>
        `<button type="button" class="mini${i === 0 ? " active" : ""}" data-src="${src}" aria-label="Photo ${i + 1} : ${p.nom}"><img src="${src}" alt="" loading="lazy" width="900" height="900"></button>`
      ).join("")}</div>` : ""}
      <div class="carte-corps">
        <h3>${p.nom}</h3>
        <p class="accroche">${p.accroche}</p>
        <ul class="liste-check">${p.points.map((x) => `<li>${x}</li>`).join("")}</ul>
        <p class="prix-ligne"><span class="prix">${euro(p.prix)}</span>${p.prixBarre ? ` <s>${euro(p.prixBarre)}</s>` : ""}</p>
        <button class="btn btn-plein">Ajouter et payer</button>
      </div>`;
    carte.querySelector(".btn").addEventListener("click", () => acheter(p.stripeLink));
    const principale = carte.querySelector(".img-principale");
    carte.querySelectorAll(".mini").forEach((m) => m.addEventListener("click", () => {
      principale.src = m.dataset.src;
      carte.querySelectorAll(".mini").forEach((x) => x.classList.toggle("active", x === m));
    }));
    grille.appendChild(carte);
  });

  // Pack
  const total = B.produits.reduce((s, p) => s + p.prix, 0);
  document.getElementById("pack-nom").textContent = B.pack.nom;
  document.getElementById("pack-desc").textContent = B.pack.description;
  document.getElementById("pack-prix").textContent = euro(B.pack.prix);
  document.getElementById("pack-barre").textContent = euro(total);
  document.getElementById("pack-eco").textContent = "Vous économisez " + euro(total - B.pack.prix);
  document.getElementById("pack-btn").addEventListener("click", () => acheter(B.pack.stripeLink));

  // Divers
  document.getElementById("bandeau").textContent =
    `🚚 Livraison offerte dès ${B.livraisonOfferteDes} € · Expédié sous 24 h`;
  document.querySelectorAll(".lien-email").forEach((a) => { a.href = "mailto:" + B.email; a.textContent = B.email; });
  document.getElementById("annee").textContent = new Date().getFullYear();
})();
