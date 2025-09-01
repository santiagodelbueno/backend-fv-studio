const mongoose = require('mongoose');
const User = require('../models/User');
require('dotenv').config();

mongoose.connect(process.env.MONGO_URI).then(async () => {
  const users = await User.find({ email: 'flor@fv.com' });
  console.log('Usuarios encontrados:', users.length);
  users.forEach((user, index) => {
    console.log(`#${index + 1}`, user);
  });
  process.exit();
});
