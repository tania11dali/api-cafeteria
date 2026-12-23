function responderJson(res, estado, datos, cabeceraExtra = {}) {
    res.writeHead(estado, { 'Content-Type': 'application/json', ...cabeceraExtra });
    res.end(JSON.stringify(datos));
}

function crearApp(db) {
    return function manejarPeticion(req, res) {
        const { pathname } = new URL(req.url, 'http://localhost');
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
