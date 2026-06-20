async function loadJson(path) {
  const response = await fetch(path, { cache: "no-store" });
  if (!response.ok) throw new Error(`Impossible de charger ${path}`);
  return response.json();
}

const fallbackPublications = [
  {
    categorie: "Contractualisation",
    titre: "Formations sanitaires",
    description: "Contrats PMA et PCA avec des centres de santé, HGR, zones de santé, DPS Ituri et centrales de distribution de médicaments."
  },
  {
    categorie: "Programmes",
    titre: "PRODS, NDICI et USE",
    description: "Appui aux programmes de renforcement de l'offre, d'accès aux soins et aux projets Unis pour la Santé et l'Éducation."
  },
  {
    categorie: "Sécurité des fonds",
    titre: "Procédures et audits",
    description: "Utilisation d'outils de gestion reconnus, procédures FED et audits certifiés dans le cadre de plusieurs programmes."
  }
];

const fallbackDocuments = [
  {
    titre: "Dépliant institutionnel",
    description: "Présentation de l'EUP FASS PO, mission, objectifs, sources de financement, contractualisation et coordonnées.",
    fichier: "depliant-eup-fass-po.docx",
    bouton: "Télécharger le dépliant"
  },
  {
    titre: "Volume des financements",
    description: "Tableau des budgets, réalisations et taux de réalisation des financements canalisés par l'EUP FASS PO.",
    fichier: "financements-eup-fass-po.xlsx",
    bouton: "Télécharger le tableur"
  },
  {
    titre: "Publications à venir",
    description: "Cette zone pourra accueillir les rapports, communiqués, appels d'offres, offres d'emploi et documents officiels.",
    fichier: "#contact",
    bouton: "Proposer un document"
  }
];

const fallbackGallery = [
  {
    image: "facade-eup-fass-po.jpeg",
    alt: "Façade principale de l'EUP FASS PO",
    legende: "Façade principale de l'EUP FASS PO à Bunia."
  }
];

function text(value) {
  return value == null ? "" : String(value);
}

function renderPublications(items) {
  const grid = document.getElementById("dynamicPublications");
  if (!grid) return;
  grid.innerHTML = items.map((item) => `
    <article class="publication">
      <div class="pub-visual" aria-hidden="true"></div>
      <div class="publication-content">
        <span class="tag">${text(item.categorie)}</span>
        <h3>${text(item.titre)}</h3>
        <p>${text(item.description)}</p>
      </div>
    </article>
  `).join("");
}

function renderDocuments(items) {
  const grid = document.getElementById("dynamicDocuments");
  if (!grid) return;
  grid.innerHTML = items.map((item) => {
    const href = text(item.fichier);
    const download = href.startsWith("#") ? "" : " download";
    return `
      <article class="document-card">
        <h3>${text(item.titre)}</h3>
        <p>${text(item.description)}</p>
        <a href="${href}"${download}>${text(item.bouton || "Ouvrir")}</a>
      </article>
    `;
  }).join("");
}

function renderGallery(items) {
  const grid = document.getElementById("dynamicGallery");
  if (!grid) return;
  const cards = items.map((item) => `
    <article class="gallery-item">
      <img src="${text(item.image)}" alt="${text(item.alt)}">
      <div>${text(item.legende)}</div>
    </article>
  `).join("");
  grid.innerHTML = cards + `
    <article class="notice">
      <h3>Activités et ateliers</h3>
      <p>Ajoutez ici des photos des réunions, formations, supervisions et activités institutionnelles.</p>
    </article>
    <article class="notice">
      <h3>Missions terrain</h3>
      <p>Ajoutez ici des images illustrant l'appui aux zones de santé et aux formations sanitaires.</p>
    </article>
  `;
}

async function bootDynamicContent() {
  try {
    const [publications, documents, gallery] = await Promise.all([
      loadJson("data/publications.json"),
      loadJson("data/documents.json"),
      loadJson("data/gallery.json")
    ]);
    renderPublications(publications.items || []);
    renderDocuments(documents.items || []);
    renderGallery(gallery.items || []);
  } catch (error) {
    console.warn(error);
    renderPublications(fallbackPublications);
    renderDocuments(fallbackDocuments);
    renderGallery(fallbackGallery);
  }
}

bootDynamicContent();
