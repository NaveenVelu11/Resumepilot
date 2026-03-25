const express = require('express');
const multer = require('multer');
const { improveText, calculateAtsScore, parseResume } = require('../controllers/aiController');
const { protect } = require('../middleware/auth');

const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 5 * 1024 * 1024 } });

const router = express.Router();
router.use(protect);
router.post('/improve', improveText);
router.post('/ats-score', calculateAtsScore);
router.post('/parse-resume', upload.single('resume'), parseResume);

module.exports = router;
