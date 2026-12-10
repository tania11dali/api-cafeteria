const http = require('node:http');
const { manejarPeticion } = require('./app');
const puerto = process.env.PORT || 3000;
const servidor = http.createServer(manejarPeticion);
servidor.listen(puerto, function () {
    console.log(`Escuchando en el puerto ${puerto}`);
});
