// Junta las fichas de data/productos/*.json en data/catalogo.json, que es lo que lee la página.
// Netlify lo corre solo en cada publicación (ver netlify.toml). Para probar en la compu: node armar-catalogo.js
const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, 'data', 'productos');
const productos = [];
for (const f of fs.readdirSync(dir).filter(n => n.endsWith('.json'))) {
  try {
    const p = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'));
    if (p && p.nombre) productos.push(p);
  } catch (e) {
    console.error('Ficha con error, se saltea:', f, e.message);
  }
}
const ord = p => (typeof p.orden === 'number' ? p.orden : Number(p.orden) || 9999);
productos.sort((a, b) => ord(a) - ord(b) || a.nombre.localeCompare(b.nombre, 'es'));
fs.writeFileSync(path.join(__dirname, 'data', 'catalogo.json'), JSON.stringify({ productos }));
console.log('Catálogo armado con', productos.length, 'productos');
