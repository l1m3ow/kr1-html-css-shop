import { build } from 'esbuild';
import { mkdir, readdir, unlink, writeFile } from 'node:fs/promises';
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
  ['index.html', 'ShopProject — компьютерные аксессуары', 'Компьютерные аксессуары для учёбы, работы и отдыха.'],
  ['catalog.html', 'Каталог — ShopProject', 'Двадцать моделей: клавиатуры, мыши, гарнитуры и другие аксессуары.'],
  ['contacts.html', 'Контакты — ShopProject', 'Адрес, карта и часы работы ShopProject.'],
  ['order.html', 'Оформление заказа — ShopProject', 'Учебная форма оформления заказа ShopProject.'],
  ...products.map(({path, title, description}) => [path, title + ' — ShopProject', description]),
];
const escape = (value) => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;');
await Promise.all(pages.map(([file, title, description]) => writeFile(file, `<!doctype html>
<html lang="ru" data-theme="dark">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="description" content="${escape(description)}">
    <title>${escape(title)}</title>
    <script>
      try {
        const savedTheme = localStorage.getItem('shop-theme');
        if (savedTheme === 'light' || savedTheme === '"light"') document.documentElement.dataset.theme = 'light';
      } catch {}
    </script>
    <link rel="stylesheet" href="css/style.css?v=react">
    <link rel="stylesheet" href="css/responsive.css?v=react">
    <link rel="stylesheet" href="css/shop.css?v=react">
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
console.log(`ShopProject: ${pages.length} страниц, ${output}`);
