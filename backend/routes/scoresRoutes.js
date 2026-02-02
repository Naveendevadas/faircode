const express = require('express');
const router = express.Router();
const scoresController = require('../controller/scoresController');

router.post('/add', scoresController.addGame);
router.get('/get', scoresController.getGame);

module.exports = router;
