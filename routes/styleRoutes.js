const express = require('express');
const router = express.Router();
const { getStyleById, getLogoByUserId } = require('../controllers/styleController');

router.get('/logo/:userId', getLogoByUserId); 
router.get('/:id', getStyleById);  // GET /api/styles/:id

module.exports = router;
