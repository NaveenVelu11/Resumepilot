const express = require('express');
const { exportPDF } = require('../controllers/pdfController');
const { protect } = require('../middleware/auth');

const router = express.Router();
router.get('/:id', protect, exportPDF);

module.exports = router;
