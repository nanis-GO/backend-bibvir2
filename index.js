const express = require('express');
const cors = require('cors');
require('dotenv').config();

const libroRoutes = require('./routes/libro.routes');

const app = express();

// Middlewares (Para que entienda JSON y permita conexiones externas)
app.use(cors());
app.use(express.json());

// Rutas
app.use('/api', libroRoutes);

// Iniciar el servidor
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Servidor Node.js corriendo en http://localhost:${PORT}`);
});