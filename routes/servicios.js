const express = require('express');
const router = express.Router();
const Servicio = require('../models/Service');
const verifyToken = require('../middlewares/auth'); // Asegurate que la ruta sea correcta

// Obtener todos los servicios activos (público)
router.get('/', async (req, res) => {
  try {
    const servicios = await Servicio.find({ activo: true });
    res.json(servicios);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener servicios' });
  }
});

// Agregar un nuevo servicio (protegido)
router.post('/', verifyToken, async (req, res) => {
  try {
    const nuevoServicio = new Servicio(req.body);
    const guardado = await nuevoServicio.save();
    res.status(201).json(guardado);
  } catch (error) {
    res.status(400).json({ error: 'Error al crear servicio' });
  }
});

// (opcional) Obtener todos los servicios (incluye inactivos)
router.get('/all', verifyToken, async (req, res) => {
  try {
    const servicios = await Servicio.find();
    res.json(servicios);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener todos los servicios' });
  }
});

// (opcional) Desactivar un servicio
router.patch('/:id/desactivar', verifyToken, async (req, res) => {
  try {
    const servicio = await Servicio.findByIdAndUpdate(
      req.params.id,
      { activo: false },
      { new: true }
    );
    res.json(servicio);
  } catch (error) {
    res.status(400).json({ error: 'Error al desactivar servicio' });
  }
});

// PUT para editar un servicio
router.put('/:id', verifyToken, async (req, res) => {
  try {
    const actualizado = await Servicio.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(actualizado);
  } catch (error) {
    res.status(400).json({ error: 'Error al actualizar servicio' });
  }
});

// DELETE (soft delete)
router.delete('/:id', verifyToken, async (req, res) => {
  try {
    await Servicio.findByIdAndUpdate(req.params.id, { activo: false });
    res.status(204).send();
  } catch (error) {
    res.status(400).json({ error: 'Error al eliminar servicio' });
  }
});


module.exports = router;
