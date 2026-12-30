const { responderJson } = require('../http');
const { listarProductos, obtenerProducto } = require('../productos');

function listar(db, searchParams, res) {
    const categoria = searchParams.get('categoria');
    const productos = listarProductos(db, categoria);
    responderJson(res, 200, productos);
}

function obtener(db, id, res) {
    if (!/^[1-9]\d*$/.test(id)) {
        responderJson(res, 400, {
            error:
            {
                codigo: 'id_invalido',
                mensaje: 'El id tiene que ser un número entero positivo.'
            }
        });
        return;
    }
    const producto = obtenerProducto(db, Number(id));
    if (!producto) {
        responderJson(res, 404, {
            error:
            {
                codigo: 'no_existe',
                mensaje: 'Ese producto no existe.'
            }
        });
        return;
    }
    responderJson(res, 200, producto);
}

module.exports = { listar, obtener };
