const express = require('express');
const router = express.Router();
const { handleChat } = require('../controllers/chatController');

// Usa la función real que conecta con OpenAI y la base de datos
router.post('/', handleChat);

module.exports = router;
