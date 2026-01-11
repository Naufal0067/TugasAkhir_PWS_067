const router = require('express').Router();
const jadwalController = require('../controllers/jadwalcontrollers');
const apiKeyMiddleware = require('../middleware/apikey.middleware');
const authMiddleware = require('../middleware/auth.middleware'); // Pastikan kamu punya middleware JWT

// 1. Route untuk USER (Akses lewat API Key)
// Kita buat path berbeda agar tidak bentrok, misalnya /api/jadwal/view
router.get('/jadwal/user', apiKeyMiddleware, jadwalController.getAll);

// 2. Route untuk ADMIN (Akses lewat JWT/Login)
// Admin tidak perlu API Key, tapi perlu login (authMiddleware)
router.get('/jadwal', authMiddleware, jadwalController.getAll);
router.post('/jadwal', authMiddleware, jadwalController.create);
router.put('/jadwal/:id', authMiddleware, jadwalController.update);
router.delete('/jadwal/:id', authMiddleware, jadwalController.delete);

module.exports = router;