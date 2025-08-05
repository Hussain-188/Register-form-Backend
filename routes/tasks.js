const express = require('express');
const router = express.Router();
const { assignTask, getTasks } = require('../controllers/taskController');
const { authMiddleware, isAdmin } = require('../middleware/authMiddleware');

router.post('/assign', authMiddleware, isAdmin, assignTask);
router.get('/my', authMiddleware, getTasks);

module.exports = router;
