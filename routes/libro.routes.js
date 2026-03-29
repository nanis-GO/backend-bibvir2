const express = require('express');
const router = express.Router();
const libroController = require('../controllers/libro.controller');

// Definir las rutas CRUD
router.get('/libros', libroController.getLibros);          // Leer
router.post('/libros', libroController.createLibro);       // Crear
router.put('/libros/:id', libroController.updateLibro);    // Actualizar
router.delete('/libros/:id', libroController.deleteLibro); // Eliminar

module.exports = router;