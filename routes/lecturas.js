const express = require('express');
const router = express.Router();
const lecturaController = require('../controllers/lecturaController');

router.get('/', lecturaController.getLecturas);

module.exports = router;
