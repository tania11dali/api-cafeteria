const fs = require('node:fs');
const path = require('node:path');
const { abrirBase } = require('../src/db');
const db = abrirBase(':memory:');
db.exec(fs.readFileSync(path.join(__dirname, 'datos.sql'), 'utf8'));
function probar(descripcion, sql, ...valores) {
    try {
        db.prepare(sql).run(...valores);
        console.log('MAL, la base lo dejo pasar:', descripcion);
    } catch (error) {
        console.log('BIEN, la base lo frenó', descripcion, '->',error.message);
    }
}
probar('producto con precio negativo', 'INSERT INTO productos (nombre, precio, categoria) VALUES (?, ?, ?)', 'Prueba', -5, 'bebidas');
probar('producto con precio 0', 'INSERT INTO productos (nombre, precio, categoria) VALUES (?, ?, ?)', 'Prueba', 0, 'bebidas');
probar('producto con precio en texto', 'INSERT INTO productos (nombre, precio, categoria) VALUES (?, ?, ?)', 'Prueba', 'mucho', 'bebidas');
probar('producto nombre repetido', 'INSERT INTO productos (nombre, precio, categoria) VALUES (?, ?, ?)', 'Medialuna', 1, 'bebidas');
