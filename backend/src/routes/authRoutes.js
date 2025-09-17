
const express = require('express');
const router = express.Router();
const authController = require('../controllers/Authentication/authController');

router.post('/signup', authController.signup);
router.post('/login', authController.login);
router.get('/verify', authController.verify);
router.post('/logout', authController.logout);

module.exports = router;
