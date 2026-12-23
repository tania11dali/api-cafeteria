function listarProductos(db, categoria) {
    if (categoria) {
        const filas = db.prepare(
            `SELECT id, nombre, precio, categoria, activo
            FROM productos
            WHERE activo = 1 AND categoria = ?
            ORDER BY nombre`).all(categoria);
        return filas;
    } else {
        const filas = db.prepare(
            `SELECT id, nombre, precio, categoria, activo
            FROM productos
            WHERE activo = 1 
            ORDER BY nombre`).all();
        return filas;
    }
}

function obtenerProducto(db, id) {
    const producto = db.prepare(
        `SELECT id, nombre, precio, categoria, activo
        FROM productos
        WHERE id = ?`).get(id);
    return producto;
}

module.exports = { listarProductos, obtenerProducto };
