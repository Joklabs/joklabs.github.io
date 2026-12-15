const short = {
  crafterfinder:
    "Trouve un artisan et prépare tes fabrications avec le livre des recettes.|Find a crafter and plan your crafts with the recipe book.",
  warbringer:
    "Suis tes combats en monde ouvert et retrouve tes rivaux.|Track open-world battles and find your rivals.",
  rollguard:
    "Compare les jets du groupe et repère les choix de butin douteux.|Review group rolls and spot questionable loot choices.",
  twinkguard:
    "Compare les pièces et prépare ton équipement pour ta tranche de niveau.|Compare items and plan upgrades for your level bracket.",
  "forever-one":
    "Une suite à composer pour le PvP, le PvE et l’économie.|A modular suite for PvP, PvE and the economy.",
};
const platforms = {
  Discord:
    "Pose tes questions et échange avec les autres joueurs.|Ask questions and chat with other players.",
  CurseForge: "Installe les versions publiques.|Get public releases.",
  GitHub: "Signale un problème sur le site.|Report a website issue.",
  YouTube: "Découvre les addons en action.|Watch addon demos.",
  TikTok:
    "Retrouve les vidéos courtes du studio.|See short clips from the studio.",
};
const categories = [
  "Mise à jour|Update",
  "Nouvelle version|New release",
  "Correctif|Patch",
  "Annonce|Announcement",
  "Journal de développement|Dev diary",
  "Projet à venir|Upcoming project",
];
const stories = [
  [
    "warbringer",
    1,
    "Les rivalités du PvP sauvage|Rivalries in world PvP",
    "battle",
  ],
  [
    "crafterfinder",
    0,
    "Le livre des artisans se réorganise|A new order for the recipe book",
    "book",
  ],
  ["rollguard", 0, "Qui a tiré Besoin ?|Who rolled Need?", "support"],
];
const contexts = {
  warbringer: [
    "Sur la piste de ta Némésis|On your Nemesis’ trail",
    "Saisis /wb après un combat en monde ouvert. Retrouve ton adversaire dans l’historique et compare tes résultats confirmés aux estimations. Pour la saison en cours, utilise /wt season.|Type /wb after an open-world fight. Find your opponent in the encounter history and compare confirmed results with estimates. Use /wt season to inspect the current season.",
    "battle",
  ],
  rollguard: [
    "Un jet, trois choix|One roll, three choices",
    "Essaie /rg demo avant de rejoindre un groupe. Agrandis la fenêtre pour lire les jets et règle les alertes sonores. Une alerte privée te laisse vérifier la situation avant de réagir.|Try /rg demo before joining a party. Resize the window to read rolls and adjust sound alerts. A private warning lets you check the situation before responding.",
    "support",
  ],
  twinkguard: [
    "Garder le niveau 19 en vue|Keeping level 19 in sight",
    "Dans la démonstration, le personnage est niveau 14. La barre d’expérience indique les cinq niveaux qui le séparent de son plafond. Le guide de la version de travail classe les pièces à rechercher selon la spécialisation.|The character in the demo is level 14. The XP bar shows the five levels left before the cap. The development guide orders gear upgrades by specialization.",
    "studio",
  ],
  "forever-one": [
    "Un profil pour chaque aventure|A profile for every adventure",
    "La vision de Forever One commence par un profil commun. Imagine passer de tes outils d’artisanat à ton interface de groupe en changeant de profil. Studio, Library, Instinct et Agora sont encore à l’étude.|Forever One starts with the idea of a shared profile. Imagine switching from crafting tools to your party interface by changing profiles. Studio, Library, Instinct and Agora are still concepts.",
    "book",
  ],
};
export function rooms({
  all,
  t,
  url,
  logo,
  btn,
  heading,
  source,
  name,
  link,
  socials,
  github,
  cf,
  date,
  icon,
  art,
  brand,
  disclaimer,
  lang,
  page,
}) {
  const channels = [
    socials[0],
    ["CurseForge", cf + "members/joklabs/projects"],
    ["GitHub", github],
    socials[2],
    socials[1],
  ];
  const glyph = (n) =>
    `<img src="/assets/icons/${n.toLowerCase()}.svg" width="26" height="26" alt="">`;
  const state = (p) =>
    p.slug
      ? t("Disponible|Available") +
        " · " +
        p.version +
        (p.beta ? t(" / Bêta 2.0| / 2.0 beta") : "")
      : t("En développement|In development") +
        (p.version ? " · " + p.version : "");
  const download = (p) =>
    p.slug
      ? btn(
          source(p),
          "Télécharger sur CurseForge|Download on CurseForge",
          "up",
          "primary",
        )
      : "";
  const mark = (p, size = 300) =>
    `<img loading="lazy" src="${logo(p, true)}" width="${size}" height="${size}" alt="">`;
  const join = `<section class="join" id="community">${heading("Communauté|Community")}<div class="channels">${channels.map(([n, h]) => `<article>${glyph(n)}<h3>${n}</h3><p>${t(platforms[n])}</p>${btn(h, n === "Discord" ? "Rejoindre Discord|Join Discord" : n, "up", n === "Discord" ? "primary" : "")}</article>`).join("")}</div></section>`;
  const cards = (list) =>
    `<div class="cards">${list.map((p) => `<article class="card" data-id="${p.id}" data-state="${p.slug ? "live" : "dev"}" data-search="${[p.name, t(p.category), t(short[p.id]), t(p.intro), ...p.features.map(t), t(p.plan)].join(" ")}" style="--accent:${p.color}"><a class="emblem" href="${url(p.id)}" aria-label="${p.name}">${mark(p)}</a><div class="info"><small>${t(p.category)}</small><h3>${p.name}</h3><p>${t(short[p.id])}</p><div class="state">${state(p)}</div><div class="buttons">${btn(url(p.id), "Présentation|Overview")}${download(p)}</div></div></article>`).join("")}</div>`;
  const downloads = () =>
    `<section class="download-list" id="downloads">${all.map((p) => `<article style="--accent:${p.color}">${mark(p, 110)}<div><small>${state(p)}</small><h3>${link(p.id, p.beta ? "CrafterFinder" : p.name)}</h3><p>${t(short[p.id])}</p>${p.slug ? "WoW Forever · 1.60.1" : p.version ? "WoW Forever · 16001" : t("Compatibilité à définir|Compatibility pending")}</div>${download(p) || btn(url(p.id), "Voir le projet|View project")}</article>`).join("")}</section>`;
  const news = (filter = true) =>
    `<section class="journal">${
      filter
        ? `<div class="actions"><label>${t("Catégorie|Category")}<select id="topic"><option value="">${t("Toutes les actualités|All news")}</option>${categories.map((s, i) => `<option value="${i}" ${stories.some((r) => r[1] === i) ? "" : "disabled"}>${t(s)}</option>`).join("")}</select></label><label>Addon<select id="project"><option value="">${t("Tous les addons|All addons")}</option>${all
            .filter((p) => p.slug)
            .map(
              (p) =>
                `<option value="${p.id}">${p.name.split(" 2.0")[0]}</option>`,
            )
            .join(
              "",
            )}</select></label></div><p id="none" role="status" hidden>${t("Aucune publication pour cette sélection.|No posts match these filters.")}</p>`
        : heading("Dernières actualités|Latest news")
    }<div class="stories">${stories
      .map(([id, c, title, img]) => {
        const p = all.find((p) => p.id === id);
        return `<article data-topic="${c}" data-project="${id}" style="--accent:${p.color}"><div class="scene">${art(img)}${mark(p, 95)}</div><div class="info"><small>${t(categories[c])} · <time datetime="${p.date}">${date(p.date)}</time></small><h3>${t(title)}</h3><b>${p.name.split(" 2.0")[0]} · ${p.version}</b><p>${t(p.change)}</p>${btn(url(id) + "#log", "Lire la note|Read release notes")}</div></article>`;
      })
      .join(
        "",
      )}</div>${filter ? "" : `<div class="actions">${btn(url("news"), "Toutes les actualités|All news")}</div>`}</section>`;
  const feature = () =>
    `<section class="economic"><div class="e-view"><small>${t("Projet phare|Featured project")}</small><h2>CrafterFinder 2.0</h2><p>${t("De la recette au prix de vente, la version 2.0 vise à réunir tes décisions économiques dans un seul atelier.|From recipe to selling price, version 2.0 aims to bring your economic decisions into one workshop.")}</p><figure><img loading="lazy" width="1280" height="720" src="/assets/screenshots/crafterfinder2.webp" alt="${t("Résultats de recherche dans CrafterFinder|CrafterFinder search results")}"><figcaption>${t("Démonstration · Annuaire des artisans|Demo · Crafter directory")}</figcaption></figure></div><div class="stages">${[
      [
        "Version publique · 1.5.3|Public release · 1.5.3",
        "Annuaire des artisans, recherche de recettes, favoris et messages privés.|Crafter directory, recipe search, favorites and whispers.",
      ],
      ["Bêta interne · 2.0.1-beta.1|Internal beta · 2.0.1-beta.1", all[0].beta],
      [
        "En développement|In development",
        "L’atelier économique s’appuie sur les composants nécessaires et les quantités en stock. L’analyse de leur valeur reste à valider.|The economic workshop builds on required materials and stock counts. Valuation still needs testing.",
      ],
      [
        "À l’étude · Market Intelligence|Planned · Market Intelligence",
        "Analyse de l’hôtel des ventes, historique des prix, valorisation des sacs et de la banque, Vendor Sniper, Vendor Craft et Craft Profit.|Auction house analysis, price history, bag and bank valuation, Vendor Sniper, Vendor Craft and Craft Profit.",
      ],
    ]
      .map(
        ([title, copy]) => `<div><h3>${t(title)}</h3><p>${t(copy)}</p></div>`,
      )
      .join(
        "",
      )}${btn(url("crafterfinder"), "Explorer le projet|Explore the project", "arrow", "primary")}</div></section>`;
  const lab = () =>
    `<section class="lab" id="lab">${heading("Le laboratoire Joklabs|Joklabs Laboratory")}<div>${all
      .filter((p) => !p.slug)
      .map(
        (p) =>
          `<article>${mark(p, 180)}<small>${state(p)}</small><h3>${p.name}</h3><p>${t(p.id === "twinkguard" ? "Compare les statistiques des pièces équipées et consulte les recommandations par classe et tranche de niveau.|Compare equipped item stats and review recommendations for your class and bracket." : "Profils, interface personnalisable et gestion centralisée de modules PvP, PvE et économiques. Studio, Library, Instinct et Agora restent des concepts.|Profiles, a customizable interface and central controls for PvP, PvE and economy modules. Studio, Library, Instinct and Agora remain concepts.")}</p><b>${t("Prochaine étape|Next step")}</b><p>${t(p.plan)}</p>${btn(url(p.id), "Découvrir|Explore")}</article>`,
      )
      .join("")}</div></section>`;
  const focus = (p) =>
    p.beta
      ? feature().replace(
          btn(
            url("crafterfinder"),
            "Explorer le projet|Explore the project",
            "arrow",
            "primary",
          ),
          download(p),
        )
      : `<section class="focus">${art(contexts[p.id][2])}<div><small>${t(p.category)}</small><h2>${t(contexts[p.id][0])}</h2><p>${t(contexts[p.id][1])}</p></div></section>`;
  const related = (p) =>
    `<section class="related">${heading("Autres projets|More projects")}<div>${all
      .filter((r) => r !== p)
      .map((r) => `<a href="${url(r.id)}">${mark(r, 84)}${r.name}</a>`)
      .join("")}</div></section>`;
  const foot = (id) =>
    `<footer><div class="columns"><div>${brand}<p>${t("Studio indépendant d’addons pour World of Warcraft.|Independent World of Warcraft addon studio.")}</p>${link("about")}${link("news")}</div><div><h2>Addons</h2>${all.map((p) => link(p.id)).join("")}${link("downloads")}</div><div><h2>${t("Assistance|Help")}</h2>${["support", "faq", "contact", "changelog", "roadmap"].map((k) => link(k)).join("")}</div><div><h2>${t("Communauté|Community")}</h2>${channels.map(([n, h]) => `<a href="${h}">${glyph(n)}${n}</a>`).join("")}</div></div><div class="actions">${link("privacy")}<button id="share">${icon("share")} ${t("Partager|Share")}</button><button id="toggle"></button><div class="lang">${["fr", "en"].map((l) => `<a lang="${l}" href="${page(id, l)}" ${l === lang ? 'aria-current="true"' : ""}>${l.toUpperCase()}</a>`).join(" / ")}</div><a href="#top">${t("Retour en haut|Back to top")} ↑</a></div><p>© Joklabs · ${disclaimer}</p></footer>`;
  return { join, cards, news, downloads, feature, lab, focus, related, foot };
}
