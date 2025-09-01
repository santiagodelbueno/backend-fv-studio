const mongoose = require('mongoose');

const serviceSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  activo: { type: Boolean, default: true }
});

module.exports = mongoose.model('Servicio', serviceSchema);
