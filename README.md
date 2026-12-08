# Inventario del Aventurero

API REST con Node.js y Express para administrar los objetos del inventario de un aventurero.

## Instalación

```bash
npm install
npm start
```

El servidor corre en `http://localhost:3000`.

## Endpoints

| Método | Ruta                    | Descripción                                   |
|--------|-------------------------|-----------------------------------------------|
| GET    | `/inventario`           | Devuelve todos los objetos                    |
| POST   | `/inventario`           | Agrega un objeto (ID generado automáticamente)|
| PUT    | `/inventario/:id/usar`  | Usa una unidad del objeto                     |

### POST `/inventario`

```json
{
  "nombre": "Arco largo",
  "tipo": "ARMA",
  "cantidad": 1,
  "valor": 180
}
```

Validaciones:
- `cantidad` debe ser mayor a cero.
- `valor` no puede ser negativo.
- `tipo` debe ser `ARMA`, `ARMADURA` o `CONSUMIBLE`.

### PUT `/inventario/:id/usar`

- Resta una unidad a la cantidad del objeto.
- No permite usar objetos con cantidad cero.
- Si la cantidad llega a cero, el objeto se elimina del inventario.

## Estructura

```
app.js                      -> configuración del servidor
routes/inventario.routes.js -> servicios del inventario (express.Router)
```
