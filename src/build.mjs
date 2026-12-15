import { projects as all, labels, faq } from "./content.mjs";
import { lines, hints } from "./dragon.mjs";
import fs from "node:fs";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
process.chdir(fileURLToPath(new URL("../", import.meta.url)));
const base = "https://joklabs.github.io",
  cf = "https://www.curseforge.com/",
  github = "https://github.com/Joklabs",
  issues = github + "/joklabs.github.io/issues";
const save = (file, data) => {
  fs.mkdirSync(dirname(file), { recursive: true });
  fs.writeFileSync(file, data);
};
const urls = [];
const icons = {
  box: "M12 2 2 7v10l10 5 10-5V7L12 2Zm0 20V12l10-5M2 7l10 5M7 4.5l10 5",
  flask: "M8 3h8M9 3v7L3 20q0 1 1 1h16q1 0 1-1L15 10V3M7 14h10",
  arrow: "M3 12h17m-6-6 6 6-6 6",
  globe:
    "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M2 12h20M12 2Q3 12 12 22Q21 12 12 2",
  menu: "M3 6h18M3 12h18M3 18h18",
  share: "M10 14 14 10M8 9l4-4a5 5 0 0 1 7 7l-4 4M16 15l-4 4a5 5 0 0 1-7-7l4-4",
  up: "M5 10V5h14v14h-5M19 5 4 20",
  down: "M4 9l8 7 8-7",
};
const icon = (k) =>
  `<svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="${icons[k]}"/></svg>`;
const gem = '<i class="gem" aria-hidden="true"></i>';
const art = (id, alt = "", lazy = true) =>
  `<img src="/assets/avatar/${id}.webp" alt="${alt}" ${lazy ? 'loading="lazy"' : 'fetchpriority="high"'}>`;
const logo = (p, small = false) =>
  `/assets/addons/${p.id}/${small ? "small" : "logo"}.webp`;
const source = (p) => cf + "wow/addons/" + p.slug;
const languages = ["fr", "en"];
const page = (id, l) =>
  (l === "en" ? "/en" : "") +
  (id === "home"
    ? "/"
    : (all.some((p) => p.id === id) ? "/addons/" : "/") + id + "/");
for (const lang of languages) {
  const fr = lang === "fr",
    t = (s = "") => s.split("|")[fr ? 0 : 1] ?? s.split("|")[0],
    url = (id) => page(id, lang);
  const name = (id) => t(labels[id] ?? all.find((p) => p.id === id)?.name);
  const status = (p) =>
    t(
      p.beta
        ? "1.5.3 · Bêta 2.0|1.5.3 · 2.0 beta"
        : p.slug
          ? "Disponible|Available"
          : "En développement|In development",
    );
  const version = (p) =>
    p.slug
      ? p.version
      : p.version
        ? t("En développement|In development") + " · " + p.version
        : t("En conception|In design");
  const btn = (href, label, k = "arrow", cls = "") =>
    `<a class="btn ${cls}" href="${href}">${t(label)} ${icon(k)}</a>`;
  const link = (id, text = name(id)) => `<a href="${url(id)}">${t(text)}</a>`;
  const heading = (s) => `<h2 class="heading">${gem}${t(s)}${gem}</h2>`;
  const brand = `<a class="brand" href="${url("home")}"><img src="/assets/branding/flask.svg" alt="">Joklabs</a>`;
  const nav = ["home", "addons", "news", "roadmap", "about", "support"];
  const socials = [
    ["Discord", "https://discord.gg/BWNpbNqcbw"],
    ["TikTok", "https://www.tiktok.com/@joklabs"],
    ["YouTube", "https://www.youtube.com/channel/UCq5UomG5KiuaNPgQhv4zz7w"],
  ];
  const community = `<div class="actions socials">${socials.map(([name, href]) => `<a class="btn ${name === "Discord" ? "primary" : ""}" href="${href}"><img width="23" height="23" alt="" src="/assets/icons/${name.toLowerCase()}.svg">${name} ${icon("up")}</a>`).join("")}</div><div class="actions">${btn(cf + "members/joklabs/projects", "CurseForge", "up")}${btn(github, "GitHub", "up")}</div>`;
  const motto = t("Forgé pour les aventuriers.|Forged for adventurers.")
    .normalize()
    .toUpperCase();
  const studio =
    "Joklabs est un studio indépendant qui développe des addons pour World of Warcraft. Notre laboratoire part de questions que l’on se pose en jeu.|Joklabs is an independent studio building addons for World of Warcraft. Our lab starts with questions that come up while playing.";
  const philosophy =
    "Qui peut fabriquer cette pièce ? Pourquoi ce jet de butin semble-t-il étrange ? Nous concevons des outils qui répondent à ces questions en laissant le joueur décider.|Who can craft this piece? Why does that loot roll look odd? We build tools that answer these questions and leave the decision to the player.";
  const disclaimer = t(
    "Joklabs est un studio indépendant, sans affiliation officielle avec Blizzard Entertainment.|Joklabs is an independent studio and is not officially affiliated with Blizzard Entertainment.",
  );
  const cards = (list) =>
    `<div class="cards">${list.map((p) => `<a class="card" data-id="${p.id}" data-state="${p.slug ? "live" : "dev"}" data-search="${[p.name, t(p.category), t(p.intro), ...p.features.map(t)].join(" ")}" style="--accent:${p.color}" href="${url(p.id)}"><span class="emblem"><img loading="lazy" width="440" height="440" src="${logo(p, true)}" alt=""></span><strong>${p.name}</strong><span>${t(p.category)}</span><small>${status(p)} ${icon("arrow")}</small></a>`).join("")}</div>`;
  const date = (d) =>
    new Date(d + "T12:00Z").toLocaleDateString(lang, {
      day: "numeric",
      month: "long",
      year: "numeric",
      timeZone: "UTC",
    });
  const news = () =>
    `<div class="rows">${[all[1], all[0], all[2]].map((p) => `<a href="${url(p.id)}#log"><img loading="lazy" width="82" height="82" alt="" src="${logo(p, true)}"><div><time datetime="${p.date}">${date(p.date)}</time><h3>${p.name.split(" 2.0")[0]} · ${p.version}</h3>${t(p.change)}</div>${icon("arrow")}</a>`).join("")}</div>`;
  const split = (img, title, body, over = "Joklabs") =>
    `<section class="split"><div>${art(img)}</div><div><small>${t(over)}</small><h2>${t(title)}</h2>${body}</div></section>`;
  const introStudio = () =>
    split(
      "book",
      "Dans le laboratoire|Inside the laboratory",
      `<p>${t(studio)}</p><h3>${t("Notre philosophie|Our philosophy")}</h3><p>${t(philosophy)}</p>${btn(url("about"), "Découvrir le studio|Meet the studio")}`,
    );
  const join = `<section id="community" class="join">${heading("Communauté|Community")}${community}</section>`;
  const home = () => `<section class="hero">
<div class="ring" aria-hidden="true">${[..."ᚨᛞᛉᛟᚱᚷᛗᚲᛃᚾᛒᚦᚨᛞᛉᛟᚱᚷᛗᚲᛃᚾᛒᚦ"].map((r, i) => `<b style="transform:rotate(${15 * i}deg)">${r}</b>`).join("")}</div>
<div class="mage">${art("mage", t("Le mage de Joklabs et son dragon violet|The Joklabs mage and his violet dragon"), false)}</div>
<div class="embers" aria-hidden="true">${Array.from({ length: 44 }, (_, i) => `<i style="left:${(i * 37) % 100}%;top:${(i * 83) % 100}%;animation-delay:-${i * 0.73}s"></i>`).join("")}</div>
<div class="copy"><div class="ornament">${gem}</div><h1>Joklabs</h1><div class="motto">${motto}</div>
<p>${t("Studio indépendant de développement d’addons|Independent addon development studio")}<br>${t("pour|for")} <strong>World of Warcraft</strong></p>
<div class="actions"><a class="btn primary" href="${url("addons")}">${icon("box")} ${t("Découvrir les addons|Explore addons")}</a><a class="btn" href="${url("about")}">${icon("flask")} ${t("Entrer dans le laboratoire|Enter the laboratory")}</a></div></div></section>
<div class="divide"><a aria-label="Addons" href="#collection">${icon("down")}</a></div>
<section id="collection">${heading("Nos addons|Our addons")}${cards(all)}</section>
${split("gold", "CrafterFinder 2.0", `<p>${t(all[0].intro)}</p><p>${t("Version publique 1.5.3 · Nouvelle interface en bêta|Public release 1.5.3 · New interface in beta")}</p>${btn(url("crafterfinder"), "Explorer le projet|Explore the project", "arrow", "primary")}`, "À la une|Featured project")}
<section>${heading("Dernières actualités|Latest news")}${news()}</section>
<section>${heading("En développement|In development")}<div class="plans">${all
    .slice(3)
    .map((p) => `<div><h3>${link(p.id)}</h3><p>${t(p.plan)}</p></div>`)
    .join("")}</div></section>${introStudio()}${join}`;
  const filters = () =>
    `<div class="filters"><label>${t("Recherche|Search")}<input type="search" placeholder="${t("Nom ou fonctionnalité|Name or feature")}"></label><label>${t("Catégorie|Category")}<select id="category"><option value="">${t("Toutes les catégories|All categories")}</option>${all.map((p) => `<option value="${p.id}">${t(p.category)}</option>`).join("")}</select></label><label>${t("État|Status")}<select id="state"><option value="">${t("Tous les états|All statuses")}</option><option value="live">${t("Disponible|Available")}</option><option value="dev">${status(all[4])}</option></select></label></div><p role="status" id="results"></p>${cards(all)}`;
  const questions = (list) =>
    list
      .map(
        ([q, a]) =>
          `<details><summary>${t(q)}</summary><p>${t(a)}</p></details>`,
      )
      .join("");
  const shots = [
    [
      "Recherche de recette|Recipe search",
      "Artisans connectés|Online crafters",
    ],
    ["Tableau de combat|Combat overview", "Némésis|Nemesis"],
    ["Jets de groupe|Group rolls", "Comparaison|Comparison"],
    ["Suivi de l’expérience|Experience tracker"],
    [],
  ];
  const gallery = (p) =>
    `<h2>${t("Galerie|Gallery")}</h2><p>${t(shots[all.indexOf(p)].length ? "Extraits des démonstrations Joklabs. L’interface peut varier selon la version.|Frames from Joklabs demos. The interface may vary by version." : "Illustration du projet. Aucune capture en jeu disponible.|Project artwork. No in-game screenshot available.")}</p><div class="gallery">${[[logo(p), p.name + " · " + t("Emblème|Emblem")], ...shots[all.indexOf(p)].map((s, i) => ["/assets/screenshots/" + p.id + (i + 1) + ".webp", t(s)])].map(([src, alt]) => `<button class="zoom"><img loading="lazy" alt="${alt}" src="${src}">${alt} ⤢</button>`).join("")}</div><dialog aria-label="${t("Agrandissement|Enlarged image")}"><form method="dialog"><button>${t("Fermer|Close")} ×</button></form></dialog>`;
  const panel = (
    p,
  ) => `<section class="reading"><h2>${t(p.slug ? "Fonctionnalités publiques|Public features" : p.version ? "Version de travail|Development build" : "Vision du projet|Project vision")}</h2><ul>${p.features.map((f) => `<li>${t(f)}</li>`).join("")}</ul>
${p.beta ? `<h3>${t("Bêta interne|Internal beta")}</h3><p>${t(p.beta)}</p>` : ""}
${gallery(p)}
<h2>Installation</h2><p>${p.slug ? t(faq[0][1]).replace(cf + "members/joklabs/projects", source(p)) : t("Les instructions seront disponibles dès qu’une distribution publique sera confirmée.|Instructions will follow once a public release is confirmed.")}</p>
<h2 id="log">${name("changelog")}</h2>${p.date ? `<small>${date(p.date)}</small>` : ""}<p>${t(p.change)}</p>
<h2>Roadmap</h2><p>${t(p.plan)}</p><h2>FAQ</h2>${questions([[p.q, p.a], faq[3]])}<div class="actions">${btn(url("support"), "Support")}${btn(url("addons"), "Catalogue|Catalog")}</div></section>`;
  const pages = {
    addons: [
      "Catalogue des addons|Addon catalog",
      "Trouve un addon par métier, activité ou état de développement.|Find an addon by profession, activity or development status.",
      filters,
    ],
    news: [
      name("news"),
      "Les publications de Joklabs sur CurseForge.|Joklabs releases on CurseForge.",
      news,
    ],
    roadmap: [
      "Roadmap",
      "Explore les pistes de travail de chaque projet. Les priorités peuvent évoluer.|Explore the direction of each project. Priorities may change.",
    ],
    changelog: [
      name("changelog"),
      "Dernières versions documentées et état des projets.|Latest documented builds and project status.",
    ],
    about: [
      "Le laboratoire|The laboratory",
      studio,
      () =>
        `<div class="reading"><h2>${t("Notre philosophie|Our philosophy")}</h2><p>${t(philosophy)}</p><h2>${t("De la forge au jeu|From forge to game")}</h2><p>${t("Nos fiches séparent les outils disponibles sur CurseForge, les versions de travail et les idées encore sur le papier. Consulte la feuille de route pour suivre un projet.|Our pages distinguish CurseForge releases, development builds and early ideas. Follow the roadmap to explore a project.")}</p>${btn(url("roadmap"), "Roadmap")}</div>${join}`,
      "book",
    ],
    support: [
      "Support",
      "Un souci d’installation, un jet qui manque ou une erreur en jeu ? Commence par identifier ta version.|Installation trouble, a missing roll or an in-game error? Start by checking your version.",
      () =>
        `<div class="reading">${questions(faq)}<h2>${t("Signaler un problème|Report an issue")}</h2><p>${t("Pour un addon publié, utilise les commentaires sur sa fiche CurseForge. Pour le site, ouvre un ticket public sur GitHub.|For released addons, use the comments on their CurseForge pages. For website issues, open a public GitHub issue.")}</p>${all
          .filter((p) => p.slug)
          .map((p) => `<p><a href="${source(p)}">${p.name} ↗</a></p>`)
          .join("")}${btn(issues, "GitHub Issues", "up")}</div>`,
      "support",
    ],
    faq: [
      "FAQ",
      "Installation, compatibilité et conseils pour les cinq projets.|Installation, compatibility and tips for all five projects.",
      () =>
        `<div class="reading">${questions([...faq, ...all.map((p) => [p.name + " · " + t(p.q), p.a])])}${btn(url("support"), "Support")}</div>`,
    ],
    contact: [
      "Contact",
      "Retrouve Joklabs sur ses espaces publics.|Reach Joklabs through its public channels.",
      () =>
        `<div class="reading"><h2>${t("Questions sur un addon|Addon questions")}</h2><p>${t("Choisis le projet sur CurseForge et laisse un commentaire sur sa fiche.|Select a project on CurseForge and leave a comment on its page.")}</p>${btn(cf + "members/joklabs/projects", "CurseForge", "up")}<h2>${t("Site et suggestions|Website and suggestions")}</h2><p>${t("Ouvre une discussion dans les tickets du site. Les messages sont publics, évite toute donnée personnelle.|Start a thread in the website issue tracker. Posts are public, so leave out personal information.")}</p>${btn(issues, "GitHub Issues", "up")}</div>`,
      "studio",
    ],
    privacy: [
      name("privacy"),
      "Les préférences du site restent dans ton navigateur.|Site preferences stay in your browser.",
      () =>
        `<div class="reading"><h2>${t("Stockage local|Local storage")}</h2><p>${t("Le site mémorise la langue choisie et la désactivation du dragon dans le stockage local. Efface les données de ce site dans ton navigateur pour réinitialiser ces choix. Aucun outil publicitaire ou de mesure d’audience n’est intégré.|The site saves your language and dragon opt-out in local storage. Clear site data in your browser to reset these choices. The site includes no advertising or analytics tools.")}</p><h2>${t("Hébergement et liens|Hosting and links")}</h2><p>${t("GitHub Pages héberge les fichiers et reçoit les requêtes de connexion, dont ton adresse IP. Les liens externes ouvrent GitHub ou CurseForge, qui appliquent leurs propres politiques. Le bouton de partage copie le lien de la page.|GitHub Pages serves the files and receives connection requests including your IP address. External links lead to GitHub or CurseForge, where their own policies apply. The share button copies the page link.")}</p>${link("contact")}</div>`,
    ],
  };
  for (const id of [...Object.keys(labels), ...all.map((p) => p.id)]) {
    const p = all.find((p) => p.id === id),
      isHome = id === "home",
      active = p ? "addons" : id;
    const [title, desc, render, pic] = isHome
      ? ["Joklabs", studio, home]
      : p
        ? [p.name, p.intro, () => panel(p)]
        : pages[id];
    const canonical = base + url(id),
      image = base + (p ? logo(p) : "/assets/backgrounds/forge.webp");
    const full = isHome
      ? t(
          "Joklabs — Addons pour World of Warcraft|Joklabs — World of Warcraft Addons",
        )
      : t(title) + " · Joklabs";
    const list = () =>
      `<div class="rows">${all.map((item) => `<a href="${url(item.id)}${id === "changelog" ? "#log" : ""}"><img width="90" height="90" loading="lazy" alt="" src="${logo(item, true)}"><div><small>${id === "changelog" ? version(item) : status(item)}</small><h3>${item.name}</h3>${t(id === "roadmap" ? item.plan : item.change)}</div>${icon("arrow")}</a>`).join("")}</div>`;
    const meta = p
      ? `<p class="meta">${p.beta ? t("Version publique|Public release") : status(p)} · ${version(p)}${p.beta ? t(" · 2.0 en bêta| · 2.0 in beta") : ""}<br>${t("Compatibilité|Compatibility")} · ${p.slug ? "WoW Forever 1.60.1" : p.version ? "WoW Forever (16001)" : t("À définir|To be determined")}</p>${p.slug ? btn(source(p), t("Télécharger sur CurseForge|Download on CurseForge"), "up", "primary") : ""}`
      : "";
    const banner = `<section class="banner ${p || pic ? "wide" : ""}" style="--accent:${p?.color ?? "#923ae3"}"><div><small>${p ? t(p.category) : "Joklabs"}</small><h1>${t(title)}</h1><p>${t(desc)}</p>${meta}</div>${p ? `<img fetchpriority="high" src="${logo(p)}" alt="${p.name}">` : pic ? art(pic, "", false) : ""}</section>`;
    urls.push(canonical);
    save(
      "." + url(id) + "index.html",
      `<!doctype html>
<html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${full}</title><meta name="description" content="${t(desc)}"><meta name="theme-color" content="#08060d">
<link rel="canonical" href="${canonical}">${languages.map((l) => `<link rel="alternate" hreflang="${l}" href="${base + page(id, l)}">`).join("")}
<meta property="og:title" content="${full}"><meta property="og:type" content="website"><meta property="og:locale" content="${fr ? "fr_FR" : "en_GB"}"><meta property="og:image" content="${image}"><meta property="og:description" content="${t(desc)}"><meta property="og:url" content="${canonical}"><meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@type": "WebPage", name: full, url: canonical, inLanguage: lang, description: t(desc), publisher: { "@type": "Organization", name: "Joklabs", url: base, logo: base + "/assets/branding/flask.svg" } })}</script>
<link rel="icon" href="/assets/branding/flask.svg"><link rel="stylesheet" href="/style.css"><script defer src="/client.js"></script></head>
<body data-page="${id}"><a class="skip" href="#main">${t("Aller au contenu|Skip to content")}</a>
<header>${brand}<nav id="nav">${nav.map((n) => `<a href="${url(n)}" ${n === active ? 'aria-current="page"' : ""}>${name(n)}</a>`).join("")}</nav>
<div class="tools"><a class="github" href="${github}"><img width="23" height="23" alt="GitHub" src="/assets/icons/github.svg"></a><div class="lang">${icon("globe")}${languages.map((l) => `<a lang="${l}" href="${page(id, l)}" ${lang === l ? 'aria-current="true"' : ""}>${l.toUpperCase()}</a>`).join("<span>/</span>")}</div>
<button id="menu" aria-label="Menu" aria-expanded="false" aria-controls="nav">${icon("menu")}</button></div></header>
<main id="main">${isHome ? "" : banner}${(render ?? list)()}</main>
<footer>${brand}<div class="links">${Object.keys(labels)
        .map((i) => link(i))
        .join(
          "",
        )}</div><div class="actions"><button id="share">${icon("share")} ${t("Partager|Share")}</button><button id="toggle"></button></div><p>© Joklabs · ${disclaimer}</p></footer>
<aside aria-label="Dragon"><div hidden id="bubble"><button aria-label="${t("Fermer|Close")}">×</button><span aria-live="polite"></span><button class="mute">${t("Désactiver le dragon|Disable dragon")}</button></div><button id="dragon" aria-expanded="false" aria-controls="bubble" aria-label="${t("Parler au dragon|Talk to the dragon")}"><img src="/assets/dragon/companion.webp" alt=""></button></aside>
<dialog id="copy"><form method="dialog"><input readonly value="${canonical}" aria-label="URL"><button>OK</button></form></dialog>
<script id="data" type="application/json">${JSON.stringify({ lines: lines.map(t), hint: hints[id], off: t("Désactiver le dragon|Disable dragon"), on: t("Activer le dragon|Enable dragon"), copied: t("Lien copié|Link copied"), empty: t("Aucun résultat. Essaie une autre recherche.|No matches. Try a different search."), error: t("Image indisponible|Image unavailable") })}</script></body></html>`,
    );
  }
}
save(
  "sitemap.xml",
  '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
    urls.map((u) => "<url><loc>" + u + "</loc></url>").join("") +
    "</urlset>",
);
save(
  "robots.txt",
  "User-agent: *\nAllow: /\nSitemap: " + base + "/sitemap.xml\n",
);
save(".nojekyll", "");
