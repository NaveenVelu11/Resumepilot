const express = require('express');
const { createResume, getResumes, getResume, updateResume, deleteResume, getPublicResume, togglePublic } = require('../controllers/resumeController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.get('/public/:publicId', getPublicResume);
router.use(protect);
router.route('/').get(getResumes).post(createResume);
router.route('/:id').get(getResume).put(updateResume).delete(deleteResume);
router.patch('/:id/toggle-public', togglePublic);

module.exports = router;
