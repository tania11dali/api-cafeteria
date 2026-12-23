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

module.exports = { listarProductos };
