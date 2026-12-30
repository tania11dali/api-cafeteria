const { responderJson } = require('../http');
const { listarProductos } = require('../productos');

function listar(db, searchParams, res) {
    const categoria = searchParams.get('categoria');
    const productos = listarProductos(db, categoria);
    responderJson(res, 200, productos);
}

module.exports = { listar };
