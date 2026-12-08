const express = require("express");
const inventarioRouter = require("./routes/inventario.routes");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.use("/inventario", inventarioRouter);

app.use((req, res) => {
    res.status(404).json({ error: "Ruta no encontrada" });
});

app.listen(PORT, () => {
    console.log(`Servidor escuchando en http://localhost:${PORT}`);
});
