const express = require("express");
const router = express.Router();

const TIPOS_VALIDOS = ["ARMA", "ARMADURA", "CONSUMIBLE"];

let inventario = [
    { id: 1, nombre: "Poción de vida", tipo: "CONSUMIBLE", cantidad: 5, valor: 50 },
    { id: 2, nombre: "Espada de hierro", tipo: "ARMA", cantidad: 1, valor: 250 },
    { id: 3, nombre: "Escudo de madera", tipo: "ARMADURA", cantidad: 1, valor: 100 }
];

let siguienteId = inventario.length + 1;

// GET /inventario -> devuelve todos los objetos
router.get("/", (req, res) => {
    res.json(inventario);
});

// POST /inventario -> agrega un objeto nuevo
router.post("/", (req, res) => {
    const { nombre, tipo, cantidad, valor } = req.body || {};

    if (typeof nombre !== "string" || nombre.trim() === "") {
        return res.status(400).json({ error: "El nombre es obligatorio" });
    }
    if (!TIPOS_VALIDOS.includes(tipo)) {
        return res.status(400).json({ error: "El tipo debe ser ARMA, ARMADURA o CONSUMIBLE" });
    }
    if (!Number.isInteger(cantidad) || cantidad <= 0) {
        return res.status(400).json({ error: "La cantidad debe ser un entero mayor a cero" });
    }
    if (typeof valor !== "number" || Number.isNaN(valor) || valor < 0) {
        return res.status(400).json({ error: "El valor no puede ser negativo" });
    }

    const nuevoObjeto = {
        id: siguienteId++,
        nombre: nombre.trim(),
        tipo,
        cantidad,
        valor
    };

    inventario.push(nuevoObjeto);
    res.status(201).json(nuevoObjeto);
});

// PUT /inventario/:id/usar -> usa una unidad del objeto
router.put("/:id/usar", (req, res) => {
    const id = Number(req.params.id);
    const objeto = inventario.find(o => o.id === id);

    if (!objeto) {
        return res.status(404).json({ error: "Objeto no encontrado" });
    }
    if (objeto.cantidad <= 0) {
        return res.status(400).json({ error: "No se puede usar un objeto con cantidad cero" });
    }

    objeto.cantidad -= 1;

    if (objeto.cantidad === 0) {
        inventario = inventario.filter(o => o.id !== id);
        return res.json({ mensaje: `Se usó la última unidad de "${objeto.nombre}" y fue eliminado del inventario` });
    }

    res.json({ mensaje: `Se usó una unidad de "${objeto.nombre}"`, objeto });
});

module.exports = router;
