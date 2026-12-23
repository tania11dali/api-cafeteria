function responderJson(res, estado, datos, cabeceraExtra = {}) {
    res.writeHead(estado, { 'Content-Type': 'application/json', ...cabeceraExtra });
    res.end(JSON.stringify(datos));
}

module.exports = { responderJson };
