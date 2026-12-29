#!/usr/bin/env node
/**
 * SEO/GEO/AEO-ellenőrzés: úgy nézi az oldalt, ahogy egy JavaScriptet nem futtató
 * AI-bejáró (GPTBot) látja, és a keresők által ténylegesen használt jeleket vizsgálja.
 *
 *   node scripts/seo-audit.mjs                       # http://localhost:3000
 *   node scripts/seo-audit.mjs https://hornyakrichard.dev
 *
 * Hiba esetén 1-es kóddal lép ki, ha csak figyelmeztetés van, 0-val.
 */

const base = (process.argv[2] ?? "http://localhost:3000").replace(/\/$/, "");
const UA = "Mozilla/5.0 (compatible; GPTBot/1.2; +https://openai.com/gptbot)";

const PAGES = [
  { path: "/", lang: "hu", home: true },
  { path: "/en", lang: "en", home: true },
  { path: "/adatkezeles", lang: "hu" },
  { path: "/en/privacy", lang: "en" },
  { path: "/akadalymentesseg", lang: "hu" },
  { path: "/en/accessibility", lang: "en" },
];
/** Minden kezdőlap nyers HTML-jében benne kell lennie (név, szerep, névváltozatok). */
const MUST_CONTAIN = {
  hu: ["Hornyák Richárd", "Technical Business Analyst", "Richárd Hornyák", "Richard Hornyak"],
  en: ["Richárd Hornyák", "Technical Business Analyst", "Hornyák Richárd", "Richard Hornyak"],
};
/** Böngésző, keresők és AI-bejárók: mindegyiknek ugyanazt a tartalmat kell kapnia. */
const CRAWLERS = {
  böngésző:
    "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36",
  Googlebot: "Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)",
  Bingbot: "Mozilla/5.0 (compatible; bingbot/2.0; +http://www.bing.com/bingbot.htm)",
  "OAI-SearchBot": "Mozilla/5.0 (compatible; OAI-SearchBot/1.0; +https://openai.com/searchbot)",
  GPTBot: UA,
  ClaudeBot: "Mozilla/5.0 (compatible; ClaudeBot/1.0; +claudebot@anthropic.com)",
  "Claude-SearchBot": "Mozilla/5.0 (compatible; Claude-SearchBot/1.0; +https://www.anthropic.com)",
  PerplexityBot:
    "Mozilla/5.0 (compatible; PerplexityBot/1.0; +https://perplexity.ai/perplexitybot)",
};
const NAME_FORMS = ["Hornyák Richárd", "Richárd Hornyák", "Richard Hornyak", "Hornyak Richard"];
const AI_BOTS = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "PerplexityBot",
  "Google-Extended",
  "Applebot-Extended",
  "Bingbot",
];

/** A projektoldalak a webhelytérképből: egy új projekt magától bekerül az ellenőrzésbe. */
{
  const map = await fetch(`${base}/sitemap.xml`, { headers: { "user-agent": UA } }).then((res) =>
    res.text(),
  );
  for (const [, loc] of map.matchAll(/<loc>([^<]+)<\/loc>/g)) {
    const path = new URL(loc).pathname;
    if (/^\/projektek\/./.test(path)) PAGES.push({ path, lang: "hu", project: true });
    if (/^\/en\/projects\/./.test(path)) PAGES.push({ path, lang: "en", project: true });
  }
}

let errors = 0;
let warnings = 0;
const ok = (msg) => console.log(`  ok    ${msg}`);
const bad = (msg) => (errors++, console.log(`  HIBA  ${msg}`));
const warn = (msg) => (warnings++, console.log(`  FIGY  ${msg}`));
const check = (cond, msg, soft = false) => (cond ? ok(msg) : soft ? warn(msg) : bad(msg));

const get = (path, init = {}) =>
  fetch(path.startsWith("http") ? path : base + path, {
    redirect: "manual",
    ...init,
    headers: { "user-agent": UA, ...init.headers },
  });

const attr = (tag, name) => tag.match(new RegExp(`${name}="([^"]*)"`))?.[1];
const tags = (html, re) => [...html.matchAll(re)].map((m) => m[0]);
const decode = (s) =>
  s
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");
const visibleText = (html) =>
  decode(
    html
      .replace(/<script[\s\S]*?<\/script>/g, " ")
      .replace(/<style[\s\S]*?<\/style>/g, " ")
      .replace(/<[^>]+>/g, " "),
  )
    .replace(/[­⁠]/g, "")
    .replace(/\s+/g, " ");

const persons = new Map();
const pageData = new Map();

for (const page of PAGES) {
  console.log(`\n${page.path}`);
  const res = await get(page.path);
  check(res.status === 200, `200-as válasz (kapott: ${res.status})`);
  if (res.status !== 200) continue;
  const robotsHeader = res.headers.get("x-robots-tag") ?? "";
  check(
    !/noindex/i.test(robotsHeader),
    `nincs noindex fejléc ${robotsHeader ? `(${robotsHeader})` : ""}`,
  );
  const html = await res.text();
  const head = html.slice(0, html.indexOf("</head>"));

  check(attr(html.match(/<html[^>]*>/)[0], "lang") === page.lang, `<html lang="${page.lang}">`);
  check(!/<meta[^>]+name="robots"[^>]+noindex/i.test(head), "nincs noindex meta");

  const title = decode(head.match(/<title>([^<]*)<\/title>/)?.[1] ?? "");
  check(
    title.length >= 20 && title.length <= 70,
    `title ${title.length} karakter: „${title}”`,
    true,
  );
  const description = decode(
    attr(tags(head, /<meta[^>]+name="description"[^>]*>/g)[0] ?? "", "content") ?? "",
  );
  check(
    description.length >= 70 && description.length <= 170,
    `description ${description.length} karakter`,
    true,
  );

  const canonical = attr(tags(head, /<link[^>]+rel="canonical"[^>]*>/g)[0] ?? "", "href");
  const selfUrl = new URL(page.path, base).toString().replace(/\/$/, page.path === "/" ? "/" : "");
  check(
    canonical && new URL(canonical).pathname === new URL(selfUrl).pathname,
    `canonical saját magára mutat (${canonical})`,
  );
  if (canonical && !canonical.startsWith(base))
    warn(
      `a canonical más hosztra mutat (${new URL(canonical).host}); éles domainen ez helyes, helyi futtatásnál várható`,
    );

  const alternates = Object.fromEntries(
    tags(head, /<link[^>]+rel="alternate"[^>]+hrefLang="[^"]*"[^>]*>/gi).map((t) => [
      attr(t, "hrefLang"),
      new URL(attr(t, "href")).pathname,
    ]),
  );
  check(alternates[page.lang] === page.path, `hreflang önhivatkozás (${page.lang})`);
  check("x-default" in alternates, "hreflang x-default");
  pageData.set(page.path, { alternates, lang: page.lang });

  const h1 = tags(html, /<h1[\s>]/g).length;
  check(h1 === 1, `pontosan egy h1 (${h1})`);

  const imgs = tags(html, /<img[^>]*>/g);
  const noAlt = imgs.filter((t) => !/\salt="/.test(t));
  check(noAlt.length === 0, `minden képnek van alt szövege (${imgs.length} kép)`);

  const ogImage = attr(tags(head, /<meta[^>]+property="og:image"[^>]*>/g)[0] ?? "", "content");
  if (page.home || page.project) {
    check(Boolean(ogImage), "og:image");
    for (const key of ["og:title", "og:description", "og:url", "og:locale"])
      check(new RegExp(`property="${key}"`).test(head), key);
    for (const key of ["twitter:card", "twitter:title", "twitter:image"])
      check(new RegExp(`name="${key}"`).test(head), key);
    if (ogImage) {
      const img = await get(ogImage.replace(/^https?:\/\/[^/]+/, ""));
      check(
        img.status === 200 && /^image\//.test(img.headers.get("content-type") ?? ""),
        `az og:image betölthető (${img.status})`,
      );
    }
    if (page.home) {
      const md = tags(head, /<link[^>]+type="text\/markdown"[^>]*>/g);
      check(
        md.length > 0,
        "Markdown-változat jelölve (<link rel=alternate type=text/markdown>)",
        true,
      );
    }
  }

  const text = visibleText(html);
  if (page.home)
    for (const needle of MUST_CONTAIN[page.lang])
      check(text.includes(needle), `a nyers HTML (JS nélkül) tartalmazza: „${needle}”`);

  const blocks = [
    ...html.matchAll(/<script[^>]+application\/ld\+json[^>]*>([\s\S]*?)<\/script>/g),
  ].map((m) => m[1]);
  if (page.home || page.project) check(blocks.length > 0, "van JSON-LD");
  for (const block of blocks) {
    let data;
    try {
      data = JSON.parse(block);
    } catch {
      bad("a JSON-LD nem érvényes JSON");
      continue;
    }
    const graph = data["@graph"] ?? [data];
    const types = graph.map((n) => n["@type"]);
    const person = graph.find((n) => n["@type"] === "Person");
    if (page.project) {
      check(types.includes("CreativeWork"), "CreativeWork");
      check(types.includes("BreadcrumbList"), "BreadcrumbList");
      persons.set(page.path, person?.["@id"]);
    }
    if (!page.home) continue;
    check(types.includes("ProfilePage"), "ProfilePage");
    if (page.path === "/") check(types.includes("WebSite"), "WebSite (oldalnév) a gyökéroldalon");
    else check(!types.includes("WebSite"), "WebSite csak a gyökéroldalon szerepel");
    check(!types.includes("FAQPage"), "nincs külön FAQPage séma (a látható GYIK elég)");
    check(types.filter((t) => t === "Person").length === 1, "pontosan egy Person csomópont");
    const profile = graph.find((n) => n["@type"] === "ProfilePage");
    check(profile?.inLanguage === page.lang, `ProfilePage inLanguage = ${page.lang}`);
    check(
      /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2})?(Z|[+-]\d{2}:\d{2})$/.test(
        profile?.dateModified ?? "",
      ),
      "ProfilePage dateModified időponttal és időzónával",
    );
    if (person) {
      persons.set(page.path, person["@id"]);
      const names = [person.name, ...(person.alternateName ?? [])];
      const missing = NAME_FORMS.filter((n) => !names.includes(n));
      check(
        missing.length === 0,
        `Person név + alternateName lefedi a névalakokat${missing.length ? ` (hiányzik: ${missing.join(", ")})` : ""}`,
      );
      const sameAs = person.sameAs ?? [];
      check(
        sameAs.length >= 2,
        `sameAs legalább két profil (${sameAs.length}: ${sameAs.join(", ")})`,
        true,
      );
      check(Boolean(person.image), "Person image", true);
      const shown = [person.jobTitle, ...(person.sameAs ?? [])].filter(Boolean);
      check(
        shown.every((v) => html.includes(v.replace(/&/g, "&amp;")) || text.includes(v)),
        "a Person adatai a látható oldalon is szerepelnek",
        true,
      );
    }
  }
}

console.log("\nNyelvi párok és entitás");
const [hu, en] = [pageData.get("/"), pageData.get("/en")];
if (hu && en) {
  check(hu.alternates.en === "/en" && en.alternates.hu === "/", "a hreflang kölcsönös (/ ↔ /en)");
}
for (const [path, { alternates, lang }] of pageData) {
  const other = lang === "hu" ? "en" : "hu";
  const back = pageData.get(alternates[other])?.alternates[lang];
  if (path !== "/" && path !== "/en")
    check(back === path, `a hreflang kölcsönös (${path} ↔ ${alternates[other]})`);
}
const ids = new Set(persons.values());
check(ids.size === 1, `ugyanaz a Person @id mindkét nyelven (${[...ids].join(", ")})`);

console.log("\nBejárók (ugyanaz a tartalom mindenkinek)");
for (const page of PAGES.filter((p) => p.home)) {
  const sizes = [];
  for (const [label, ua] of Object.entries(CRAWLERS)) {
    const res = await get(page.path, { headers: { "user-agent": ua } });
    const html = res.status === 200 ? await res.text() : "";
    const text = visibleText(html);
    const okContent = MUST_CONTAIN[page.lang].every((n) => text.includes(n));
    const noindex =
      /noindex/i.test(res.headers.get("x-robots-tag") ?? "") ||
      /<meta[^>]+name="robots"[^>]+noindex/i.test(html);
    sizes.push(text.length);
    check(
      res.status === 200 && okContent && !noindex,
      `${page.path} ${label}: ${res.status}, teljes tartalom${noindex ? ", NOINDEX" : ""}`,
    );
  }
  const spread = Math.max(...sizes) - Math.min(...sizes);
  check(
    spread < 200,
    `${page.path}: a szöveg hossza bejárónként egyezik (eltérés ${spread} karakter)`,
    true,
  );
}

console.log("\nBelső hivatkozások a projektoldalakra");
for (const home of PAGES.filter((p) => p.home)) {
  const html = await get(home.path).then((res) => res.text());
  const missing = PAGES.filter(
    (p) => p.project && p.lang === home.lang && !html.includes(`href="${p.path}"`),
  );
  check(
    missing.length === 0,
    `${home.path}: minden projektoldal elérhető a főoldalról${missing.length ? ` (hiányzik: ${missing.map((p) => p.path).join(", ")})` : ""}`,
  );
}

console.log("\nHibaoldal");
for (const missing of ["/", "/projektek/", "/en/projects/"]) {
  const res = await get(`${missing}nincs-ilyen-oldal-${Date.now()}`);
  check(res.status === 404, `nem létező útvonal 404-et ad (${res.status})`);
  const html = await res.text();
  check(
    /<meta[^>]+name="robots"[^>]+noindex/i.test(html) || res.status === 404,
    "a hibaoldal nem indexelhető",
  );
}

console.log("\nrobots.txt");
{
  const res = await get("/robots.txt");
  const body = await res.text();
  check(res.status === 200, "elérhető");
  check(/^Sitemap:\s*\S+/im.test(body), "Sitemap sor");
  check(!/^Disallow:\s*\/\s*$/im.test(body), "nincs teljes tiltás");
  for (const bot of AI_BOTS) {
    const block = body.match(
      new RegExp(`User-agent:\\s*${bot}[\\s\\S]*?(?=\\nUser-agent:|$)`, "i"),
    )?.[0];
    if (block && /Disallow:\s*\/\s*$/im.test(block)) bad(`${bot} ki van tiltva`);
  }
  ok("egyik AI-bejáró sincs kitiltva");
}

console.log("\nsitemap.xml");
{
  const res = await get("/sitemap.xml");
  const body = await res.text();
  check(res.status === 200, "elérhető");
  const urls = [...body.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
  for (const page of PAGES) check(urls.includes(page.path), `tartalmazza: ${page.path}`);
  const lastmods = [...body.matchAll(/<lastmod>([^<]+)<\/lastmod>/g)].map((m) => m[1]);
  check(
    lastmods.length === urls.length,
    `minden URL-nek van lastmod (${lastmods.length}/${urls.length})`,
    true,
  );
  const today = new Date().toISOString().slice(0, 10);
  check(
    lastmods.every((d) => !Number.isNaN(Date.parse(d)) && d.slice(0, 10) <= today),
    "a lastmod dátumok érvényesek, nem a jövőben",
  );
  check(
    !/<changefreq>|<priority>/.test(body),
    "nincs changefreq/priority (a Google figyelmen kívül hagyja)",
    true,
  );
}

console.log("\nllms.txt");
{
  const res = await get("/llms.txt");
  const body = await res.text();
  check(res.status === 200, "elérhető");
  check(
    /text\/(markdown|plain)/.test(res.headers.get("content-type") ?? ""),
    `Content-Type: ${res.headers.get("content-type")}`,
  );
  check(
    body.includes("Hornyák Richárd") && body.includes("Richárd Hornyák"),
    "mindkét névalak szerepel",
  );
}

console.log("\nPDF-önéletrajzok");
for (const [pdf, page] of [
  ["/Hornyak_Richard_CV_Technical_Business_Analyst.pdf", "/"],
  ["/Hornyak_Richard_CV_Technical_Business_Analyst_EN.pdf", "/en"],
]) {
  const res = await get(pdf, { method: "HEAD" });
  check(res.status === 200, `${pdf} elérhető`);
  const link = res.headers.get("link") ?? "";
  const target = link.match(/<([^>]+)>;\s*rel="?canonical"?/)?.[1];
  check(
    Boolean(target) && new URL(target, base).pathname === page,
    `canonical Link fejléc → ${page}${target ? "" : " (hiányzik)"}`,
    true,
  );
}

console.log(`\n${errors} hiba, ${warnings} figyelmeztetés.`);
process.exit(errors ? 1 : 0);
