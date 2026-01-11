const express = require('express');
const router = express.Router();
const controller = require('../controllers/auth.controllers');
const authMiddleware = require('../middleware/auth.middleware');

router.post('/register', controller.register);
router.post('/login', controller.login);
router.post('/logout', controller.logout);

router.post('/generate-api-key', authMiddleware, controller.generateApiKey);
router.get('/apikey', authMiddleware, controller.getApiKey);

module.exports = router;
