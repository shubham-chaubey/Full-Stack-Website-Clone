// routes/userRoutes.js
const express = require('express');
const router = express.Router();
const { signup } = require('../controller/form_controller1');

// POST /api/signup
router.post('/signup', form_routes1);

module.exports = router;
