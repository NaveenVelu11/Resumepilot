const express = require('express');
const { register, registerValidation, login, getMe } = require('../controllers/authController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.post('/register', registerValidation, register);
router.post('/login', login);
router.get('/me', protect, getMe);

module.exports = router;
