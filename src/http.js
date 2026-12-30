function responderJson(res, estado, datos, cabeceraExtra = {}) {
    res.writeHead(estado, { 'Content-Type': 'application/json', ...cabeceraExtra });
    res.end(JSON.stringify(datos));
}

function metodoNoPermitido(res, permitidos) {
    responderJson(res, 405, {
        error:
        {
            codigo: "metodo_no_permitido",
            mensaje: "Esa ruta solo acepta ${permitidos}."
        }
    }, { 'Allow': permitidos }
    );
}

module.exports = { responderJson, metodoNoPermitido };
