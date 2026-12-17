/* =====================================================
   ATELIER — edit EVERYTHING about you in this CONFIG.
   To use your real artwork, set `img: "images/your-file.jpg"`
   on any piece. Without `img`, an elegant generated sketch
   is shown as a placeholder.
   ===================================================== */
const CONFIG = {
  firstName: "Your",
  lastName: "Name",
  tagline: "Draughtswoman, painter & couturier of dreams.",
  portrait: "",                       // e.g. "images/me.jpg"
  portraitCaption: "The artist, in the studio.",

  lead: "I draw the woman before she exists, paint the atmosphere she walks through, and cut the cloth that finally lets her appear.",
  bio1: "Write a few lines about your story here — where you began, what first made you pick up a pencil or a brush, and the moment fashion and fine art became one language for you.",
  bio2: "Describe your influences, your signature style, and what you want people to feel when they stand in front of your work or wear your designs.",

  facts: [
    { k: "Born",       v: "City, Country" },
    { k: "Based",      v: "City, Country" },
    { k: "Education",  v: "Your school or self-taught" },
    { k: "Languages",  v: "English, Tagalog" }
  ],

  disciplines: [
    { title: "Drawing", level: 95, icon: "pencil",
      text: "Fashion croquis, figure studies and portraiture in graphite, ink and charcoal — line as pure emotion.",
      tags: ["Graphite & Charcoal", "Ink & Pen", "Fashion Illustration"] },
    { title: "Painting", level: 90, icon: "brush",
      text: "Oils, acrylic and watercolour. Dramatic colour, baroque light and a love of the theatrical.",
      tags: ["Oil & Acrylic", "Watercolour", "Mixed Media"] },
    { title: "Fashion Design", level: 92, icon: "dress",
      text: "Concept to cloth: draping, pattern, construction and embellishment, with a taste for romantic extravagance.",
      tags: ["Draping & Pattern", "Embellishment", "Costume & Couture"] }
  ],

  // category: Drawing | Painting | Fashion
  works: [
    { title: "Étude de Rose",         cat: "Drawing",  meta: "Ink on paper, 2025",          seed: 11, ratio: 1.3,  img: "" },
    { title: "La Reine Écarlate",     cat: "Fashion",  meta: "Gown design, silk & tulle, 2026", seed: 23, ratio: 1.5,  img: "" },
    { title: "Nocturne",              cat: "Painting", meta: "Oil on canvas, 2024",         seed: 37, ratio: 1.0,  img: "" },
    { title: "Croquis No. 7",         cat: "Drawing",  meta: "Graphite, 2025",              seed: 41, ratio: 1.45, img: "" },
    { title: "Baroque Reverie",       cat: "Painting", meta: "Acrylic & gold leaf, 2026",   seed: 59, ratio: 1.25, img: "" },
    { title: "Robe de Minuit",        cat: "Fashion",  meta: "Evening wear concept, 2025",  seed: 67, ratio: 1.4,  img: "" },
    { title: "Mademoiselle",          cat: "Drawing",  meta: "Charcoal, 2024",              seed: 73, ratio: 1.15, img: "" },
    { title: "Jardin Sanglant",       cat: "Painting", meta: "Watercolour, 2026",           seed: 89, ratio: 1.35, img: "" },
    { title: "Corolle",               cat: "Fashion",  meta: "Couture silhouette, 2026",    seed: 97, ratio: 1.5,  img: "" }
  ],

  quote: "Fashion is the art of making the impossible wearable.",
  quoteBy: "— Your Name",

  process: [
    { t: "Inspiration", d: "Museums, old film, flowers, music — a mood board is gathered like a bouquet." },
    { t: "Sketch",      d: "Hundreds of fast croquis until a single line finally breathes." },
    { t: "Colour & Cloth", d: "Painted studies and fabric swatches decide the palette and texture." },
    { t: "Construction",d: "Draping, patterning and finishing by hand — the dream becomes wearable." }
  ],

  chronicle: [
    { y: "2026", t: "Solo Exhibition — Title",     w: "Gallery name, City",   d: "A short description of the show or the pieces you presented." },
    { y: "2025", t: "Capsule Collection",         w: "Your label",            d: "Describe a collection, show or collaboration here." },
    { y: "2024", t: "Group Show — Title",         w: "Gallery or venue",      d: "Add awards, features, or commissions you're proud of." },
    { y: "2022", t: "Education / Workshop",       w: "School or mentor",      d: "Studies, residencies or training that shaped your hand." }
  ],

  email: "hello@example.com",
  phone: "+00 000 000 0000",
  location: "City, Country",
  socials: [
    { label: "Instagram", url: "https://instagram.com/" },
    { label: "Pinterest", url: "https://pinterest.com/" },
    { label: "Behance",   url: "https://behance.net/" }
  ]
};

/* ================== helpers ================== */
const $  = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const mulberry = a => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };

/* ================== bind text ================== */
const full = `${CONFIG.firstName} ${CONFIG.lastName}`.trim();
const bindMap = {
  name: full, monogram: (CONFIG.firstName[0] || "A").toUpperCase(),
  firstName: CONFIG.firstName, lastName: CONFIG.lastName,
  tagline: CONFIG.tagline, portraitCaption: CONFIG.portraitCaption,
  lead: CONFIG.lead, bio1: CONFIG.bio1, bio2: CONFIG.bio2,
  quote: CONFIG.quote, quoteBy: CONFIG.quoteBy,
  phone: CONFIG.phone, location: CONFIG.location
};
$$("[data-bind]").forEach(el => { const v = bindMap[el.dataset.bind]; if (v != null) el.textContent = v; });
document.title = `${full} — Artist & Fashion Designer`;
$("#year").textContent = $("#yearFoot").textContent = new Date().getFullYear();
const mail = $("#mailLink"); mail.href = `mailto:${CONFIG.email}`; mail.textContent = CONFIG.email;
$("#socials").innerHTML = CONFIG.socials.map(s => `<a href="${s.url}" target="_blank" rel="noopener">${s.label}</a>`).join("");
if (CONFIG.portrait) $("#portraitInner").innerHTML = `<img src="${CONFIG.portrait}" alt="Portrait of ${full}">`;

$("#facts").innerHTML = CONFIG.facts.map(f => `<li><span>${f.k}</span><b>${f.v}</b></li>`).join("");

/* ================== hero rosette (generative ornament) ================== */
(() => {
  const g = $("#roseSvg"); let out = "";
  for (let i = 0; i < 36; i++) {
    out += `<ellipse cx="100" cy="100" rx="${18 + i * 2.2}" ry="${6 + i * .9}" transform="rotate(${i * 10} 100 100)"/>`;
  }
  out += `<circle cx="100" cy="100" r="96"/><circle cx="100" cy="100" r="99" stroke-dasharray="1 3"/>`;
  g.innerHTML = out;
})();

/* ================== disciplines ================== */
const ICONS = {
  pencil: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.2"><path d="M10 54l4-14L42 12l10 10-28 28z"/><path d="M38 16l10 10M14 40l10 10"/><path d="M10 54l6-2-4-4z" fill="currentColor"/></svg>`,
  brush:  `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.2"><path d="M52 8c-10 6-22 18-26 26l6 6c8-4 20-16 26-26z"/><path d="M26 34c-8 0-10 8-12 14s-4 8-8 8c10 4 22 0 24-10 1-4 0-8-4-12z"/></svg>`,
  dress:  `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.2"><path d="M26 6l6 6 6-6 3 14-5 8 14 30H10l14-30-5-8z"/><path d="M24 28h16M32 12v10M22 44c6 3 14 3 20 0"/></svg>`
};
$("#discGrid").innerHTML = CONFIG.disciplines.map((d, i) => `
  <article class="disc reveal" style="--lvl:${d.level}%;transition-delay:${i * .15}s">
    <span class="disc__no">0${i + 1}</span>
    <div class="disc__icon">${ICONS[d.icon] || ""}</div>
    <h3>${d.title}</h3>
    <p>${d.text}</p>
    <ul>${d.tags.map(t => `<li>${t}</li>`).join("")}</ul>
    <div class="disc__bar"><i></i></div>
    <div class="disc__lvl"><span>Mastery</span><span>${d.level}%</span></div>
  </article>`).join("");

/* ================== generative placeholder art ================== */
const PALETTES = [
  ["#6d0f1c", "#b2475a", "#e0c488", "#130f0f"],
  ["#1c2340", "#6c5b9e", "#e0c488", "#0a0808"],
  ["#3a0e14", "#b9975b", "#f2eadb", "#130f0f"],
  ["#12302a", "#8a9a5b", "#e0c488", "#0a0808"],
  ["#4a1a35", "#c46a8a", "#f2eadb", "#130f0f"]
];

function artDrawing(seed, W, H) {
  const r = mulberry(seed), ink = "#1a1414", paper = "#efe6d4";
  let s = `<rect width="${W}" height="${H}" fill="${paper}"/>`;
  // paper stains
  for (let i = 0; i < 5; i++) s += `<circle cx="${r() * W}" cy="${r() * H}" r="${40 + r() * 90}" fill="#cdb98a" opacity=".12"/>`;
  // croquis figure: long flowing curves
  const cx = W / 2 + (r() - .5) * 20;
  for (let i = 0; i < 46; i++) {
    const o = (i - 23) * 1.6, t = r() * 5;
    s += `<path d="M${cx + o * .4} ${H * .08} C ${cx - 70 + o + t} ${H * .3}, ${cx + 60 + o - t} ${H * .5}, ${cx + o * (1.6 + r())} ${H * .93}" fill="none" stroke="${ink}" stroke-width="${.3 + r() * .5}" opacity="${.35 + r() * .5}"/>`;
  }
  // head
  s += `<ellipse cx="${cx}" cy="${H * .1}" rx="15" ry="20" fill="none" stroke="${ink}" stroke-width=".9"/>`;
  // hatching
  for (let i = 0; i < 40; i++) {
    const x = cx - 60 + r() * 120, y = H * .3 + r() * H * .55;
    s += `<line x1="${x}" y1="${y}" x2="${x + 16}" y2="${y + 24}" stroke="${ink}" stroke-width=".35" opacity=".5"/>`;
  }
  // a single red accent
  s += `<path d="M${cx - 30} ${H * .45} q 30 20 60 0" stroke="#8a1424" stroke-width="2" fill="none"/>`;
  s += `<circle cx="${cx + 26}" cy="${H * .12}" r="3" fill="#8a1424"/>`;
  return s;
}

function artPainting(seed, W, H) {
  const r = mulberry(seed), p = PALETTES[seed % PALETTES.length];
  let s = `<defs><filter id="b${seed}"><feGaussianBlur stdDeviation="${18 + r() * 12}"/></filter><filter id="t${seed}"><feTurbulence type="fractalNoise" baseFrequency=".02 .06" numOctaves="3" seed="${seed}"/><feDisplacementMap in="SourceGraphic" scale="30"/></filter></defs>`;
  s += `<rect width="${W}" height="${H}" fill="${p[3]}"/>`;
  s += `<g filter="url(#b${seed})">`;
  for (let i = 0; i < 7; i++) s += `<ellipse cx="${r() * W}" cy="${r() * H}" rx="${60 + r() * 120}" ry="${50 + r() * 140}" fill="${p[Math.floor(r() * 3)]}" opacity="${.55 + r() * .4}"/>`;
  s += `</g><g filter="url(#t${seed})" stroke-linecap="round" fill="none">`;
  for (let i = 0; i < 16; i++) {
    const x = r() * W, y = r() * H;
    s += `<path d="M${x} ${y} q ${r() * 120 - 60} ${r() * 80 - 40} ${r() * 160 - 80} ${r() * 120 - 60}" stroke="${p[Math.floor(r() * 3)]}" stroke-width="${3 + r() * 14}" opacity="${.35 + r() * .5}"/>`;
  }
  s += `</g>`;
  // gold leaf flecks
  for (let i = 0; i < 24; i++) s += `<rect x="${r() * W}" y="${r() * H}" width="${2 + r() * 6}" height="${2 + r() * 6}" fill="#e0c488" opacity="${.3 + r() * .6}" transform="rotate(${r() * 90} ${W / 2} ${H / 2})"/>`;
  return s;
}

function artFashion(seed, W, H) {
  const r = mulberry(seed), p = PALETTES[seed % PALETTES.length];
  const cx = W / 2, top = H * .12, waist = H * .38, hem = H * .9, flare = 70 + r() * 70;
  let s = `<defs><linearGradient id="g${seed}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${p[1]}"/><stop offset="1" stop-color="${p[0]}"/></linearGradient></defs>`;
  s += `<rect width="${W}" height="${H}" fill="${p[3]}"/>`;
  s += `<circle cx="${cx}" cy="${H * .45}" r="${W * .42}" fill="${p[0]}" opacity=".35"/>`;
  s += `<circle cx="${cx}" cy="${H * .45}" r="${W * .42}" fill="none" stroke="#b9975b" stroke-width=".6" stroke-dasharray="2 4"/>`;
  // gown
  const gown = `M${cx - 14} ${top} Q${cx - 24} ${waist - 30} ${cx - 16} ${waist} C${cx - 30} ${waist + 70} ${cx - flare - 20} ${hem - 90} ${cx - flare - 34} ${hem} Q${cx} ${hem + 22} ${cx + flare + 34} ${hem} C${cx + flare + 20} ${hem - 90} ${cx + 30} ${waist + 70} ${cx + 16} ${waist} Q${cx + 24} ${waist - 30} ${cx + 14} ${top} Q${cx} ${top - 12} ${cx - 14} ${top}Z`;
  s += `<path d="${gown}" fill="url(#g${seed})" stroke="#e0c488" stroke-width="1"/>`;
  // pleats
  for (let i = -9; i <= 9; i++) s += `<path d="M${cx + i * 1.6} ${waist} Q${cx + i * 9} ${(waist + hem) / 2} ${cx + i * (flare + 34) / 9} ${hem + 8}" fill="none" stroke="#e0c488" stroke-width=".4" opacity=".55"/>`;
  // corset lacing
  for (let i = 0; i < 9; i++) s += `<path d="M${cx - 8} ${top + 16 + i * 10} L${cx + 8} ${top + 24 + i * 10} M${cx + 8} ${top + 16 + i * 10} L${cx - 8} ${top + 24 + i * 10}" stroke="#f2eadb" stroke-width=".5" opacity=".7"/>`;
  // head & neck
  s += `<ellipse cx="${cx}" cy="${top - 26}" rx="11" ry="14" fill="#efe6d4"/><rect x="${cx - 3}" y="${top - 14}" width="6" height="12" fill="#efe6d4"/>`;
  // hair swirl
  s += `<path d="M${cx - 12} ${top - 34} q 12 -22 26 0 q -4 -6 -12 -4" fill="${p[2]}"/>`;
  // annotations
  s += `<line x1="${cx + flare + 40}" y1="${hem - 20}" x2="${cx + flare + 74}" y2="${hem - 50}" stroke="#e0c488" stroke-width=".5"/><text x="${cx + flare + 78}" y="${hem - 52}" font-family="Cormorant Garamond,serif" font-style="italic" font-size="11" fill="#e0c488">silk tulle</text>`;
  s += `<text x="16" y="${H - 16}" font-family="Cormorant Garamond,serif" font-style="italic" font-size="12" fill="#b9975b">Look ${String(seed % 30).padStart(2, "0")}</text>`;
  return s;
}

function buildArt(w, size = 300) {
  const H = Math.round(size * w.ratio);
  const body = w.cat === "Drawing" ? artDrawing(w.seed, size, H)
             : w.cat === "Painting" ? artPainting(w.seed, size, H)
             : artFashion(w.seed, size, H);
  return `<svg viewBox="0 0 ${size} ${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${w.title}">${body}</svg>`;
}
const artHTML = w => w.img ? `<img src="${w.img}" alt="${w.title}" loading="lazy">` : buildArt(w);

/* ================== gallery ================== */
const gallery = $("#gallery");
gallery.innerHTML = CONFIG.works.map((w, i) => `
  <figure class="piece reveal" data-cat="${w.cat}" data-i="${i}" tabindex="0">
    <div class="piece__art"><div>${artHTML(w)}</div></div>
    <figcaption class="piece__cap"><h3>${w.title}</h3><span>${w.cat === "Fashion" ? "Fashion Design" : w.cat}</span></figcaption>
  </figure>`).join("");

$("#filters").addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  $$("#filters button").forEach(x => x.classList.toggle("is-active", x === b));
  const f = b.dataset.filter;
  $$(".piece").forEach(p => p.classList.toggle("is-hidden", f !== "all" && p.dataset.cat !== f));
});

/* ================== lightbox ================== */
const lb = $("#lightbox"); let current = 0;
const visible = () => $$(".piece").filter(p => !p.classList.contains("is-hidden")).map(p => +p.dataset.i);
function openLB(i) {
  current = i; const w = CONFIG.works[i];
  $("#lbArt").innerHTML = w.img ? `<img src="${w.img}" alt="${w.title}">` : buildArt(w, 420);
  $("#lbCat").textContent = w.cat === "Fashion" ? "Fashion Design" : w.cat;
  $("#lbTitle").textContent = w.title; $("#lbMeta").textContent = w.meta;
  lb.classList.add("is-open"); lb.setAttribute("aria-hidden", "false"); document.body.style.overflow = "hidden";
}
const closeLB = () => { lb.classList.remove("is-open"); lb.setAttribute("aria-hidden", "true"); document.body.style.overflow = ""; };
const step = d => { const v = visible(); const n = (v.indexOf(current) + d + v.length) % v.length; openLB(v[n]); };
gallery.addEventListener("click", e => { const p = e.target.closest(".piece"); if (p) openLB(+p.dataset.i); });
gallery.addEventListener("keydown", e => { if (e.key === "Enter") { const p = e.target.closest(".piece"); if (p) openLB(+p.dataset.i); } });
$("#lbClose").onclick = closeLB; $("#lbPrev").onclick = () => step(-1); $("#lbNext").onclick = () => step(1);
lb.addEventListener("click", e => { if (e.target === lb) closeLB(); });
addEventListener("keydown", e => { if (!lb.classList.contains("is-open")) return; if (e.key === "Escape") closeLB(); if (e.key === "ArrowLeft") step(-1); if (e.key === "ArrowRight") step(1); });

/* ================== process + chronicle ================== */
$("#steps").innerHTML = CONFIG.process.map((s, i) => `
  <li class="step reveal" style="transition-delay:${i * .12}s"><div class="step__n">0${i + 1}</div><h3>${s.t}</h3><p>${s.d}</p></li>`).join("");
$("#timeline").innerHTML = CONFIG.chronicle.map(c => `
  <div class="tl reveal"><div class="tl__year">${c.y}</div><div><h3>${c.t}</h3><small>${c.w}</small><p>${c.d}</p></div></div>`).join("");

/* ================== reveal on scroll ================== */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } }), { threshold: .12 });
const startReveal = () => $$(".reveal").forEach(el => io.observe(el));

/* ================== loader ================== */
addEventListener("load", () => {
  setTimeout(() => {
    $("#loader").classList.add("is-done");
    startReveal();
    setTimeout(() => $("#loader").classList.add("is-gone"), 2600);
  }, 1500);
});

/* ================== nav ================== */
const nav = $("#nav"), burger = $("#burger"), links = $(".nav__links");
addEventListener("scroll", () => nav.classList.toggle("is-scrolled", scrollY > 60), { passive: true });
burger.onclick = () => { burger.classList.toggle("is-open"); links.classList.toggle("is-open"); };
links.addEventListener("click", e => { if (e.target.tagName === "A") { burger.classList.remove("is-open"); links.classList.remove("is-open"); } });

/* ================== cursor ================== */
const cur = $("#cursor");
addEventListener("mousemove", e => { cur.style.left = e.clientX + "px"; cur.style.top = e.clientY + "px"; });
document.addEventListener("mouseover", e => cur.classList.toggle("is-hover", !!e.target.closest("a,button,.piece")));

/* ================== hero parallax ================== */
const rose = $(".hero__rose");
addEventListener("scroll", () => { if (scrollY < innerHeight) $(".hero__title").style.transform = `translateY(${scrollY * .12}px)`; }, { passive: true });