import { build } from 'esbuild';
import { mkdir, readdir, unlink, writeFile } from 'node:fs/promises';
import { brand } from '../src/brand.js';
import { products } from '../src/products.js';

await mkdir('assets', { recursive: true });
const built = await build({
  entryPoints: { shop: 'src/main.jsx' },
  outdir: 'assets',
  entryNames: '[name]-[hash]',
  bundle: true,
  minify: true,
  target: ['es2020'],
  define: { 'process.env.NODE_ENV': '"production"' },
  legalComments: 'inline',
  metafile: true,
});
const output = Object.keys(built.metafile.outputs).find((path) => path.endsWith('.js'));
const pages = [
  ['index.html', brand + ' — компьютерные аксессуары', 'Компьютерные аксессуары для учёбы, работы и отдыха.'],
  ['catalog.html', 'Каталог — ' + brand, 'Двадцать моделей: клавиатуры, мыши, гарнитуры и другие аксессуары.'],
  ['about.html', 'О нас — ' + brand, 'О проекте и возможностях каталога.'],
  ['contacts.html', 'Контакты — ' + brand, 'Адрес, карта и часы работы.'],
  ['order.html', 'Оформление заказа — ' + brand, 'Учебная форма оформления заказа.'],
  ...products.map(({path, title, description}) => [path, title + ' — ' + brand, description]),
];
const escape = (value) => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;');
await Promise.all(pages.map(([file, title, description]) => writeFile(file, `<!doctype html>
<html lang="ru" data-theme="dark">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="description" content="${escape(description)}">
    <title>${escape(title)}</title>
    <link rel="icon" type="image/svg+xml" href="images/technogoose.svg">
    <script>
      try {
        const savedTheme = localStorage.getItem('shop-theme');
        if (savedTheme === 'light' || savedTheme === '"light"') document.documentElement.dataset.theme = 'light';
      } catch {}
    </script>
    <link rel="stylesheet" href="css/style.css?v=react">
    <link rel="stylesheet" href="css/responsive.css?v=react">
    <link rel="stylesheet" href="css/shop.css?v=technogoose-2">
    <script src="${output}" defer></script>
  </head>
  <body id="top">
    <div id="root"></div>
    <noscript>Для работы магазина включите JavaScript.</noscript>
  </body>
</html>
`)));
for (const name of await readdir('assets')) {
  if (/^shop-[A-Z0-9]+\.js$/.test(name) && 'assets/' + name !== output) await unlink('assets/' + name);
}
console.log(`${brand}: ${pages.length} страниц, ${output}`);
