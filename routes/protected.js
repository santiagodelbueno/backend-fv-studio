const express = require('express');
const router = express.Router();
const verifyToken = require('../middlewares/auth');

router.get('/', verifyToken, (req, res) => {
  res.json({ message: '🔐 Access granted', userId: req.user.id });
});

module.exports = router;
