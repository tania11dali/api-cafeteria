function listarProductos(db) {
    const filas = db.prepare(
        `SELECT id, nombre, precio, categoria, activo
        FROM productos
        WHERE activo = 1 
        ORDER BY nombre`).all();
    return filas;
}

module.exports = { listarProductos };
