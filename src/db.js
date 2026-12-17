const { DatabaseSync } = require('node:sqlite');
const fs = require('node:fs');
const path = require('node:path');
function abrirBase(ruta = process.env.DB_PATH || 'cafeteria.db') {
    const db = new DatabaseSync(ruta);
    db.exec('PRAGMA foreign_keys = ON;');
    const esquema = fs.readFileSync(path.join(__dirname, '..', 'db', 'schema.sql'), 'utf8');
    db.exec(esquema);    
    return db; 
}

module.exports = { abrirBase };
