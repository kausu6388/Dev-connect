const express = require('express');
const router = express.Router();
const { registerUser, loginUser, getMe, getUsers, getUser } = require('../controllers/userController');
const authMiddleware = require('../middlewares/authMiddleware');
const followRoutes = require('./followRoutes'); // Will create this next

// Route /api/users/:id/follow
router.use('/:id/follow', followRoutes);

// Route: /api/users
router.route('/').post(registerUser).get(getUsers);
router.post('/login', loginUser);
router.get('/me', authMiddleware, getMe);
router.route('/:id').get(getUser);

module.exports = router;
