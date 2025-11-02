const express = require('express');
const router = express.Router();

const { updateUser } = require('../controllers/usersController');

// PUT /api/users
router.put('/', updateUser);

module.exports = router;