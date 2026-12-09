// Arma la lista de productos para el catálogo de Meta (anuncios de catálogo / remarketing).
// Lee los productos, precios y fotos de tienda.html (lo que ve la clienta), así que si cambia un precio
// basta volver a correrlo.  Uso, desde la carpeta sitio:  node prueba/catalogo_meta.js
// Sale:  catalogo-meta.csv  (Meta lo lee todos los días en https://merch.sustanciap.com/catalogo-meta.csv)
//        prueba/catalogo-fotos.tsv  (id → foto de la tienda; prueba/fotos_meta.swift la vuelve vertical 4:5 en fotos/meta/<id>-v.jpg)
// El id de cada fila es el mismo que la tienda le manda a Meta (content_ids) en cada paso: así Meta sabe qué producto mostrar.
const fs = require('fs'), vm = require('vm'), path = require('path');
const SITIO = path.join(__dirname, '..');
const BASE = 'https://merch.sustanciap.com/';
const html = fs.readFileSync(path.join(SITIO, 'tienda.html'), 'utf8');
const ini = html.indexOf('const PIMGS='), fin = html.indexOf('const porId');
if (ini < 0 || fin < ini) throw new Error('No encontré los productos en tienda.html');
const datos = vm.runInNewContext(html.slice(ini, fin) + '\n;({P, COMBOS, MAYA, PIMGS})', { console });
const slug = p => p.n.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const filas = [], fotos = [];
const agregar = (p, { titulo, tipo, link, foto }) => {
  const oferta = p.o && p.o > p.p;
  filas.push({
    id: String(p.id),
    title: titulo,
    description: (p.d || p.c || titulo).replace(/\s+/g, ' ').trim(),
    availability: 'in stock',
    condition: 'new',
    price: (oferta ? p.o : p.p) + ' COP',
    sale_price: oferta ? p.p + ' COP' : '',
    link,
    image_link: BASE + 'fotos/meta/' + p.id + '-v.jpg', // «-v» = vertical 4:5 (nombre nuevo para que Meta no use la foto cuadrada guardada)
    brand: 'Sustancia P',
    product_type: tipo,
    custom_label_0: tipo,
  });
  fotos.push([p.id, foto]);
};
for (const p of datos.P) {
  if (p.cat === 'pijamas') agregar(p, { titulo: p.n + ' · pijama médica', tipo: 'Pijamas', link: BASE + '#p-' + slug(p), foto: p.foto });
  else agregar(p, { titulo: p.n + ' de peluche', tipo: 'Órganos de peluche', link: BASE + '#p-' + slug(p), foto: datos.PIMGS[p.id] });
}
for (const p of datos.COMBOS) agregar(p, { titulo: p.n + ' completa · suéter + pantalón', tipo: 'Pijamas', link: BASE + '#p-' + slug(p), foto: p.foto });
for (const p of datos.MAYA) agregar(p, { titulo: p.n, tipo: 'Mascotas', link: BASE + '#maya', foto: p.foto });

for (const [id, f] of fotos) if (!f || !fs.existsSync(path.join(SITIO, f))) throw new Error('Falta la foto del producto ' + id + ': ' + f);
const cols = Object.keys(filas[0]);
const csv = v => /[",\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v;
fs.writeFileSync(path.join(SITIO, 'catalogo-meta.csv'), [cols.join(','), ...filas.map(f => cols.map(c => csv(f[c])).join(','))].join('\n') + '\n');
fs.writeFileSync(path.join(__dirname, 'catalogo-fotos.tsv'), fotos.map(x => x.join('\t')).join('\n') + '\n');
console.log(filas.length + ' productos → catalogo-meta.csv');
for (const f of filas) console.log(f.id.padStart(3), f.price.padEnd(10), (f.sale_price || '').padEnd(10), f.title, ' ', f.link);
