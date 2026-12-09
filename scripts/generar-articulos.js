#!/usr/bin/env node
/*
 * Genera una página propia para cada artículo de index.html.
 * Fuente única: el objeto `articles` y el arreglo `articleOrder` de index.html.
 * Uso (desde la raíz del repositorio):  node scripts/generar-articulos.js
 * Crea/actualiza: articulos/<slug>/index.html, articulos/index.html y sitemap.xml
 */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const RAIZ = path.resolve(__dirname, '..');
const SITIO = 'https://psicologojesuspaz.cl';
const html = fs.readFileSync(path.join(RAIZ, 'index.html'), 'utf8');

function extraer(nombre, abre, cierra) {
  const i = html.indexOf('const ' + nombre + ' =');
  if (i < 0) throw new Error('No encontré ' + nombre + ' en index.html');
  let j = html.indexOf(abre, i), nivel = 0, enCadena = null;
  for (let k = j; k < html.length; k++) {
    const c = html[k];
    if (enCadena) { if (c === '\\') { k++; continue; } if (c === enCadena) enCadena = null; continue; }
    if (c === '"' || c === "'" || c === '`') { enCadena = c; continue; }
    if (c === abre) nivel++;
    else if (c === cierra && --nivel === 0) return vm.runInNewContext('(' + html.slice(j, k + 1) + ')');
  }
  throw new Error('No pude leer ' + nombre);
}

const articles = extraer('articles', '{', '}');
const articleOrder = extraer('articleOrder', '[', ']');

// Debe coincidir con slugArticulo() en index.html
function slug(t) {
  const s = t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
    .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  return s.length <= 70 ? s : s.slice(0, s.lastIndexOf('-', 70));
}
const texto = (s) => s.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
const attr = (s) => texto(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
function resumen(a) {
  const t = texto(a.body[0]);
  return t.length <= 155 ? t : t.slice(0, 152).replace(/\s+\S*$/, '') + '…';
}

const orden = articleOrder.filter((k) => articles[k]).slice().reverse(); // más reciente primero
const datos = orden.map((k) => ({ key: k, ...articles[k], slug: slug(articles[k].title) }));
const slugs = new Set();
for (const d of datos) { if (slugs.has(d.slug)) throw new Error('Slug repetido: ' + d.slug); slugs.add(d.slug); }

const CABECERA = (titulo, desc, url, extra = '') => `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${titulo}</title>
<meta name="description" content="${desc}">
<link rel="canonical" href="${url}">
<meta property="og:locale" content="es_CL">
<meta property="og:site_name" content="Jesús Paz · Psicólogo clínico">
<meta property="og:title" content="${titulo}">
<meta property="og:description" content="${desc}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITIO}/og-image.jpg">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.ico" sizes="any">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600&family=Work+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/assets/articulos.css">
<script>window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);}</script>
<script src="/assets/consentimiento.js" defer></script>
${extra}</head>
<body>
<header><div class="wrap nav"><a href="/" class="brand">Jesús Paz <span>· Psicólogo</span></a>
<nav><a href="/articulos/">Artículos</a><a href="/#agendar" class="btn-mini">Agendar hora</a></nav></div></header>
`;

const PIE = `<footer><div class="wrap">
<p><strong>Jesús Paz · Psicólogo</strong> · Registro Nacional de Prestadores Individuales de Salud N° 752154</p>
<p>Av. Libertador Bernardo O'Higgins 929, piso 2, oficina Norte, Santiago Centro · WhatsApp +56 9 4281 8448</p>
<p><a href="/#privacidad">Política de privacidad</a> · <a href="#" onclick="abrirConsentimientoCookies();return false;">Configurar cookies</a></p>
</div></footer>
</body>
</html>
`;

const CTA = `<aside class="cta"><h2>¿Te identificas con esto?</h2>
<p>Si quieres conversarlo, puedes agendar una sesión online o presencial en Santiago Centro.</p>
<div class="cta-btns"><a class="btn" href="https://agendamiento.reservo.cl/makereserva/agenda/O0iebZL0601zQH063y452tL8y4C8qa" target="_blank" rel="noopener">Agendar hora</a>
<a class="btn btn-outline" href="https://wa.me/56942818448" target="_blank" rel="noopener">Escribir por WhatsApp</a></div></aside>`;

const tarjeta = (d) => `<a class="card" href="/articulos/${d.slug}/"><span class="tag">${d.tag}</span><h3>${d.title}</h3><p>${resumen(d)}</p><span class="leer">Leer artículo →</span></a>`;

// Páginas individuales
const dirArt = path.join(RAIZ, 'articulos');
for (const ent of fs.existsSync(dirArt) ? fs.readdirSync(dirArt, { withFileTypes: true }) : []) {
  if (ent.isDirectory() && !slugs.has(ent.name)) fs.rmSync(path.join(dirArt, ent.name), { recursive: true });
}
datos.forEach((d) => {
  const url = `${SITIO}/articulos/${d.slug}/`;
  const ld = JSON.stringify({
    '@context': 'https://schema.org', '@type': 'Article', headline: texto(d.title), description: resumen(d),
    inLanguage: 'es', url, mainEntityOfPage: url, image: `${SITIO}/og-image.jpg`,
    author: { '@type': 'Person', name: 'Jesús Paz', jobTitle: 'Psicólogo', url: SITIO + '/' },
    publisher: { '@type': 'Person', name: 'Jesús Paz', url: SITIO + '/' },
  }).replace(/</g, '\\u003c');
  const otros = datos.filter((o) => o.key !== d.key).slice(0, 3);
  const pagina = CABECERA(`${attr(d.title)} | Jesús Paz, Psicólogo`, attr(resumen(d)), url,
    `<script type="application/ld+json">${ld}</script>\n`) +
`<main class="wrap articulo">
<p class="migas"><a href="/">Inicio</a> › <a href="/articulos/">Artículos</a></p>
<span class="tag">${d.tag}</span>
<h1>${d.title}</h1>
<p class="autor">Por Jesús Paz, Psicólogo</p>
<div class="cuerpo">
${d.body.map((p) => '<p>' + p + '</p>').join('\n')}
</div>
${CTA}
${otros.length ? `<section class="otros"><h2>Otros artículos</h2><div class="grid">${otros.map(tarjeta).join('')}</div>
<p class="todos"><a href="/articulos/">Ver todos los artículos →</a></p></section>` : ''}
</main>
` + PIE;
  fs.mkdirSync(path.join(dirArt, d.slug), { recursive: true });
  fs.writeFileSync(path.join(dirArt, d.slug, 'index.html'), pagina);
});

// Índice de artículos
const desc = 'Artículos sobre salud mental, ansiedad, depresión, pareja, autoestima, sueño y psicología bariátrica, escritos por Jesús Paz, psicólogo.';
fs.writeFileSync(path.join(dirArt, 'index.html'),
  CABECERA('Artículos de psicología y salud mental | Jesús Paz, Psicólogo', desc, `${SITIO}/articulos/`) +
`<main class="wrap articulo listado">
<p class="migas"><a href="/">Inicio</a> › Artículos</p>
<span class="eyebrow">Actualidad en psicología</span>
<h1>Artículos y reflexiones sobre <em>salud mental</em></h1>
<p class="intro">Todo lo publicado queda guardado aquí para que puedas consultarlo cuando quieras.</p>
<div class="grid">${datos.map(tarjeta).join('')}</div>
${CTA}
</main>
` + PIE);

// Sitemap
const hoy = new Date().toISOString().slice(0, 10);
const urls = [
  { loc: `${SITIO}/`, freq: 'weekly', pri: '1.0' },
  { loc: `${SITIO}/articulos/`, freq: 'weekly', pri: '0.8' },
  ...datos.map((d) => ({ loc: `${SITIO}/articulos/${d.slug}/`, freq: 'monthly', pri: '0.7' })),
];
fs.writeFileSync(path.join(RAIZ, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url>\n    <loc>${u.loc}</loc>\n    <lastmod>${hoy}</lastmod>\n    <changefreq>${u.freq}</changefreq>\n    <priority>${u.pri}</priority>\n  </url>`).join('\n')}
</urlset>
`);

console.log(`Listo: ${datos.length} artículos generados.`);
datos.forEach((d) => console.log(`  /articulos/${d.slug}/`));
