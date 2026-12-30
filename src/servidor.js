const http = require('node:http');
const { abrirBase } = require('./db')
const { crearApp } = require('./app');
const puerto = process.env.PORT || 3000;
const db = abrirBase();
const servidor = http.createServer(crearApp(db));
servidor.listen(puerto, function () {
    console.log(`Escuchando en el puerto ${puerto}`);
});
