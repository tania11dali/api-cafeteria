
function manejarPeticion(req, res) {
    const { pathname } = new URL(req.url, 'http://localhost');
    if (req.method === 'GET' && pathname === '/salud') {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ "ok": true }));
    }
    else if (pathname === '/salud') {
        res.writeHead(405, { 'Content-Type': 'application/json', 'Allow': 'GET' });
        res.end(JSON.stringify({
            "error":
            {
                "codigo": "metodo_no_permitido",
                "mensaje": "Esa ruta solo acepta GET."
            }
        }));
    }
    else {
        res.writeHead(404, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({
            "error":
            {
                "codigo": "no_existe",
                "mensaje": "Esa ruta no existe."
            }
        })
        );
    }
}

module.exports = { manejarPeticion };