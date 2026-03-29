const pool = require('../config/db');

// 1. Obtener todos los libros (GET)
const getLibros = async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM libros');
        res.json(rows);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al obtener los libros' });
    }
};

// 2. Crear un nuevo libro (POST)
const createLibro = async (req, res) => {
    const { titulo, autor, portada_url, paginas_totales } = req.body;
    try {
        const [result] = await pool.query(
            'INSERT INTO libros (titulo, autor, portada_url, paginas_totales) VALUES (?, ?, ?, ?)',
            [titulo, autor, portada_url, paginas_totales]
        );
        res.status(201).json({ mensaje: 'Libro creado con éxito', id: result.insertId });
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al crear el libro' });
    }
};

// 3. Actualizar un libro existente (PUT)
const updateLibro = async (req, res) => {
    const { id } = req.params;
    const { titulo, autor, estado } = req.body;
    try {
        await pool.query(
            'UPDATE libros SET titulo = ?, autor = ?, estado = ? WHERE id = ?',
            [titulo, autor, estado, id]
        );
        res.json({ mensaje: 'Libro actualizado con éxito' });
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al actualizar el libro' });
    }
};

// 4. Eliminar un libro (DELETE)
const deleteLibro = async (req, res) => {
    const { id } = req.params;
    try {
        await pool.query('DELETE FROM libros WHERE id = ?', [id]);
        res.json({ mensaje: 'Libro eliminado con éxito' });
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al eliminar el libro' });
    }
};

module.exports = {
    getLibros,
    createLibro,
    updateLibro,
    deleteLibro
};