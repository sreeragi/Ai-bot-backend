const express = require('express');
const router = express.Router();
const { getStyleById, getLogoByUserId } = require('../controllers/styleController');

router.get('/:id', getStyleById);  // GET /api/styles/:id


// ✅ New route for logo
router.get('/logo/:userId', getLogoByUserId); // GET /api/styles/logo/:userId


module.exports = router;
