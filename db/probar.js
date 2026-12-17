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

db.prepare('INSERT INTO pedidos (cliente, total) VALUES (?, ?)').run('Ana', 790000);
probar('producto no existe', 'INSERT INTO items_pedido (pedido_id, producto_id, cantidad, precio_unitario) VALUES (?, ?, ?, ?)', 1, 999, 1, 350000);
probar('pedido no existe', 'INSERT INTO items_pedido (pedido_id, producto_id, cantidad, precio_unitario) VALUES (?, ?, ?, ?)', 999, 1, 1, 350000);
probar('item con cantidad 0', 'INSERT INTO items_pedido (pedido_id, producto_id, cantidad, precio_unitario) VALUES (?, ?, ?, ?)', 1, 1, 0, 350000);
probar('item con cantidad 51', 'INSERT INTO items_pedido (pedido_id, producto_id, cantidad, precio_unitario) VALUES (?, ?, ?, ?)', 1, 1, 51, 350000);
probar('pedido con estado inventado', 'INSERT INTO pedidos (cliente, total, estado) VALUES (?, ?, ?)', 'Ana', 350000, 'robado');
