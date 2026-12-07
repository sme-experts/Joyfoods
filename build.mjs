import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';

const categories = [
  ['Chocolates', 'chocolates', 'collection-2', 'From classic chocolate to rich truffles and fudge.'],
  ['Cookies', 'cookies', 'collection-3', 'Buttery classics, millet bakes and chocolate favourites.'],
  ['Pickles', 'pickles', 'collection-4', 'Tangy pickles to serve with rice, dal and everyday meals.'],
  ['Premixes', 'premixes', 'collection-5', 'Pantry mixes for South Indian favourites like dosai, vadai and pongal.'],
  ['Squashes & Syrups', 'squashes-and-syrups', 'collection-6', 'Fruit squashes and classic Nannari syrup to serve chilled.'],
  ['Millet Powder', 'millet-powder', 'millet', 'Ask about millet powder varieties and available pack sizes.'],
  ['Jam', 'jam', 'jam', 'Find out which jam flavours and pack sizes are available.'],
];
const newPhotos = new Set(await readdir('dist/images'));
const catalogue = categories.map(([name, slug, image, description]) => ({
  name,
  slug,
  title: name.replaceAll('&', '&amp;'),
  image: newPhotos.has(slug + '.webp') ? slug : image,
  description,
}));
const cards = catalogue.map(({ title, slug, image }) =>
  `<a href="/categories/${slug}" class="category-card"><img src="/images/${image}.webp" alt="" width="640" height="480" loading="lazy"><h3>${title}</h3></a>`
).join('\n');

const html = (await readFile('dist/index.html', 'utf8')).replace('<!-- categories -->', cards);
const varieties = JSON.parse(await readFile(new URL('./varieties.json', import.meta.url), 'utf8'));
const categoryPages = Object.fromEntries(catalogue.map(({ name, title, slug, image, description }) => {
  const message = encodeURIComponent(`Hi Joy Foods! Could you share prices and availability for ${name}?`);
  return [`/categories/${slug}`, `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title} | Joy Foods</title>
<link rel="icon" href="/images/logo.webp">
<link rel="stylesheet" href="/style.css">
</head>
<body class="category-page">
<header class="site-header"><div class="wrap header-inner">
<a class="brand" href="/"><img src="/images/logo.webp" alt="" width="54" height="54"><span>Joy Foods<small>HEALTH &amp; JOY</small></span></a>
<a class="plain-link" href="/#products">All categories</a>
</div></header>
<main class="wrap space">
<div class="detail-layout">
<div class="detail-copy">
<h1>${title}</h1>
<p>${description}</p>
<a class="pill primary" href="https://wa.me/919384950270?text=${message}" target="_blank" rel="noopener">Enquire on WhatsApp</a>
</div>
<img class="detail-photo" src="/images/${image}.webp" alt="" width="640" height="480" fetchpriority="high">
</div>
<section class="variety-section" aria-labelledby="varieties-heading">
<h2 id="varieties-heading">Flavours &amp; varieties</h2>
<ul class="variety-grid">
${varieties[slug].map(({ name, description }) => `<li><h3>${name}</h3><p>${description}</p></li>`).join('')}
</ul>
</section>
<nav class="detail-nav" aria-label="Other categories">
${catalogue.filter(category => category.slug !== slug).map(category => `<a href="/categories/${category.slug}">${category.title}</a>`).join('')}
</nav>
</main>
</body>
</html>`];
}));
const photos = new Set([...html.matchAll(/(?:src|href)="\/?images\/([^"]+)"/g)].map(match => match[1]));
const assets = {};
for (const file of photos) {
  assets['/images/' + file] = (await readFile('dist/images/' + file)).toString('base64');
}
const css = await readFile('dist/style.css', 'utf8');
const js = await readFile('dist/catalog.js', 'utf8');
await mkdir('dist/server', { recursive: true });
await writeFile('dist/server/content.js', `export const html = ${JSON.stringify(html)};
export const css = ${JSON.stringify(css)};
export const js = ${JSON.stringify(js)};
export const categoryPages = ${JSON.stringify(categoryPages)};
export const assets = ${JSON.stringify(assets)};
`);
await writeFile('dist/server/index.js', await readFile('scripts/worker.js'));
