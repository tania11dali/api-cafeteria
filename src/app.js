const { responderJson } = require('./http');
const productos = require('./rutas/productos');

function crearApp(db) {
    return function manejarPeticion(req, res) {
        const { pathname, searchParams } = new URL(req.url, 'http://localhost');
        const partes = pathname.split('/');
        if (req.method === 'GET' && pathname === '/salud') {
            responderJson(res, 200, { ok: true });
        }
        else if (pathname === '/salud') {
            responderJson(res, 405, {
                error:
                {
                    codigo: "metodo_no_permitido",
                    mensaje: "Esa ruta solo acepta GET."
                }
            }, { 'Allow': 'GET' }
            );
        }
        else if (req.method === 'GET' && pathname === '/productos') {
            productos.listar(db, searchParams, res);
        }
        else if (pathname === '/productos') {
            responderJson(res, 405, {
                error:
                {
                    codigo: "metodo_no_permitido",
                    mensaje: "Esa ruta solo acepta GET."
                }
            }, { 'Allow': 'GET' }
            );
        }
        else if (req.method === 'GET' && partes[1] === 'productos' && partes.length === 3) {
            productos.obtener(db, partes[2], res);
        }
        else if (partes[1] === 'productos' && partes.length === 3) {
            responderJson(res, 405, {
                error:
                {
                    codigo: "metodo_no_permitido",
                    mensaje: "Esa ruta solo acepta GET."
                }
            }, { 'Allow': 'GET' }
            );
        }
        else {
            responderJson(res, 404, {
                error:
                {
                    codigo: "no_existe",
                    mensaje: "Esa ruta no existe."
                }
            });
        }
    };
}

module.exports = { crearApp };
