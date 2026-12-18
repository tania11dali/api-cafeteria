CREATE TABLE IF NOT EXISTS productos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nombre TEXT NOT NULL UNIQUE CHECK (length(nombre) BETWEEN 2 AND 60),
    precio INTEGER NOT NULL CHECK (precio > 0),
    categoria TEXT NOT NULL CHECK (categoria IN ('bebidas', 'comidas', 'postres')),
    activo INTEGER NOT NULL DEFAULT 1 CHECK (activo IN (0, 1))
) STRICT;

CREATE TABLE IF NOT EXISTS pedidos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    cliente TEXT NOT NULL CHECK (length(trim(cliente)) BETWEEN 3 AND 50),
    estado TEXT NOT NULL DEFAULT 'pendiente' CHECK (estado IN ('pendiente', 'en_preparacion', 'listo', 'entregado', 'cancelado')),
    total INTEGER NOT NULL CHECK (total > 0),
    creado_en TEXT NOT NULL DEFAULT (datetime('now'))
) STRICT;

CREATE TABLE IF NOT EXISTS items_pedido (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    pedido_id INTEGER NOT NULL REFERENCES pedidos(id),
    producto_id INTEGER NOT NULL REFERENCES productos(id),
    cantidad INTEGER NOT NULL CHECK (cantidad BETWEEN 1 AND 50),
    precio_unitario INTEGER NOT NULL CHECK (precio_unitario > 0)
) STRICT;

CREATE INDEX IF NOT EXISTS idx_items_pedido_pedido ON items_pedido (pedido_id);
