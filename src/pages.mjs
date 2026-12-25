import { site, ui, apps } from './content.mjs';
import { scene } from './art.mjs';

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const md = (s) => esc(s).replace(/\*([^*]+)\*/g, '<em>$1</em>').replace(/`([^`]+)`/g, '$1');
const base = (l) => (l === 'tr' ? '/tr/' : '/');
const mail = (subject) => `<a class="mail" href="mailto:${site.email}${subject ? `?subject=${encodeURIComponent(subject)}` : ''}">${site.email}</a>`;
const date = (d, l) => new Date(`${d}T12:00:00Z`).toLocaleDateString(l === 'tr' ? 'tr-TR' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

function layout({ l, path, title, desc, body, cls = '', index = true, app }) {
  const t = ui[l], o = l === 'tr' ? 'en' : 'tr';
  return `<!doctype html>
<html lang="${l}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title><meta name="description" content="${esc(desc)}"><meta name="theme-color" content="${app ? app.bg : '#061320'}">
${index ? `<link rel="canonical" href="${site.url}${base(l)}${path}"><link rel="alternate" hreflang="en" href="${site.url}/${path}"><link rel="alternate" hreflang="tr" href="${site.url}/tr/${path}"><link rel="alternate" hreflang="x-default" href="${site.url}/${path}">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:type" content="website"><meta property="og:url" content="${site.url}${base(l)}${path}"><meta property="og:image" content="${site.url}/img/share.png"><meta name="twitter:card" content="summary_large_image">` : '<meta name="robots" content="noindex">'}
<link rel="icon" type="image/svg+xml" href="/logo.svg"><link rel="preload" href="/fonts/hanken-latin.woff2" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="/styles.css"></head>
<body class="${cls}"${app ? ` style="--bg:${app.bg};--fg:${app.fg};--mark:${app.mark}"` : ''}><a class="skip" href="#main">${t.skip}</a>
<header class="top"><a class="brand" href="${base(l)}"><img src="/logo.svg" alt="" width="36" height="36">${site.name}</a>
<nav><a href="${base(l)}#apps">${t.apps}</a><a href="${base(l)}#contact">${t.contact}</a><a class="lang" href="${base(o)}${path}" lang="${o}" hreflang="${o}">${t.other}</a></nav></header>
<main id="main">${body}</main>
<footer class="band foot"><div class="wrap"><div><a class="brand" href="${base(l)}"><img src="/logo.svg" alt="" width="36" height="36">${site.name}</a><p>${mail()}</p></div>
<nav aria-label="${t.appsTitle}">${apps.map((a) => `<a href="${base(l)}${a.slug}/">${esc(a[l].name)}</a>`).join('')}</nav></div></footer></body></html>`;
}

const phone = (a, l, n, lazy = true) => `<img class="phone" src="/img/${a.slug}/${l}-${n}.webp" alt="${esc(`${a[l].name}: ${a.shots[l][n - 1]}`)}" width="640" height="1391"${lazy ? ' loading="lazy"' : ''}>`;

/** Bağlantı girilene kadar "yakında" yazar; tek mağazada yayımlanırsa ötekini yakında gösterir. */
const stores = (a, l, cls) => {
  const t = ui[l], all = [[a.ios, t.appStore], [a.android, t.playStore]];
  if (all.every(([u]) => !u)) return `<p class="soon">${t.soon}</p>`;
  return all.map(([u, n]) => u ? `<a class="${cls}" href="${u}">${n}</a>` : `<span class="soon">${t.soonOne(n)}</span>`).join('');
};

export function home(l) {
  const t = ui[l];
  return layout({ l, path: '', title: `${site.name}: ${t.title}`, desc: t.desc, cls: 'home', body: `
<section class="hero">${scene}<div class="wrap"><h1>${t.title}</h1><p class="lead">${t.lead}</p><p class="actions"><a class="button" href="#apps">${t.see}</a><a class="button quiet" href="#contact">${t.contact}</a></p></div></section>
<section class="band apps" id="apps"><div class="wrap"><h2>${t.appsTitle}</h2><ul class="shelf">${apps.map((a) => `<li><a class="shot" href="${base(l)}${a.slug}/" tabindex="-1" aria-hidden="true">${phone(a, l, 1)}</a><h3>${esc(a[l].name)}</h3>${stores(a, l, 'store')}<a class="more" href="${base(l)}${a.slug}/" aria-label="${esc(`${a[l].name}: ${t.more}`)}">${t.more}</a></li>`).join('')}</ul></div></section>
<section class="band rules"><div class="wrap"><h2>${t.promiseTitle}</h2><dl>${t.promises.map(([h, b]) => `<div><dt>${h}</dt><dd>${b}</dd></div>`).join('')}</dl></div></section>
<section class="band contact" id="contact"><div class="wrap"><h2>${t.contactTitle}</h2><p>${t.contactBody}</p><p>${mail()}</p></div></section>` });
}

const pairs = (list) => `<dl>${list.map(([h, b]) => `<div><dt>${md(h)}</dt><dd>${md(b)}</dd></div>`).join('')}</dl>`;

export function appPage(a, l) {
  const t = ui[l], c = a[l];
  return layout({ l, app: a, path: `${a.slug}/`, title: `${c.name} | ${site.name}`, desc: c.tagline, cls: 'detail', body: `
<section class="band app"><div class="wrap split"><div class="copy"><img class="icon" src="/img/${a.slug}/icon.webp" alt="" width="88" height="88"><h1>${esc(c.name)}</h1><p class="tagline">${md(c.tagline)}</p><p>${md(c.intro)}</p><div class="actions">${stores(a, l, 'button')}</div><dl class="figures">${c.figures.map(([n, w]) => `<div><dt>${esc(w)}</dt><dd>${n}</dd></div>`).join('')}</dl></div><div class="phones">${phone(a, l, 2, false)}${phone(a, l, 1, false)}</div></div></section>
<section class="band features"><div class="wrap"><div class="with-shot"><div><h2>${t.features}</h2>${pairs(c.features)}</div>${phone(a, l, 3)}</div></div></section>
<section class="band faq"><div class="wrap split"><div><h2>${t.faq}</h2>${pairs(c.faq)}</div><div><h2>${t.sources}</h2><ul>${c.sources.map((s) => `<li>${md(s)}</li>`).join('')}</ul></div></div></section>
<section class="band support" id="support"><div class="wrap"><h2>${t.support}</h2><p>${t.supportBody}</p><p>${mail(c.name)}</p><p><a href="${base(l)}${a.slug}/privacy/">${t.privacy}</a></p></div></section>` });
}

export function privacyPage(a, l) {
  const t = ui[l], c = a[l];
  return layout({ l, path: `${a.slug}/privacy/`, title: `${t.privacy}: ${c.name}`, desc: t.privacyIntro(c.name), cls: 'legal', body: `
<article class="band"><div class="text"><p><a href="${base(l)}${a.slug}/">${esc(c.name)}</a></p><h1>${t.privacy}</h1><p class="date">${t.updated}: ${date(a.updated, l)}</p><p>${esc(t.privacyIntro(c.name))}</p><ul>${c.privacy.map((s) => `<li>${md(s)}</li>`).join('')}</ul><p>${t.privacyAsk} ${mail(c.name)}</p></div></article>` });
}

export const notFound = () => layout({ l: 'en', path: '', index: false, title: `${ui.en.notFound} | ${site.name}`, desc: ui.en.notFoundBody, cls: 'legal', body: `
<article class="band"><div class="text"><h1>${ui.en.notFound}</h1><p>${ui.en.notFoundBody}</p><p><a href="/">${ui.en.home}</a></p><h2 lang="tr">${ui.tr.notFound}</h2><p lang="tr">${ui.tr.notFoundBody}</p><p><a href="/tr/" lang="tr">${ui.tr.home}</a></p></div></article>` });
