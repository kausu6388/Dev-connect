const express = require('express');
const router = express.Router({ mergeParams: true });
const authMiddleware = require('../middlewares/authMiddleware');
const { toggleFollowUser } = require('../controllers/followController');

router.post('/', authMiddleware, toggleFollowUser);

module.exports = router;
