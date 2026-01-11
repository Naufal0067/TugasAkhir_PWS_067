const { ApiKey } = require('../models');

module.exports = async (req, res, next) => {
  try {
    const apiKey = req.headers['x-api-key'];

    if (!apiKey) {
      return res.status(401).json({ message: 'API Key diperlukan' });
    }

    const key = await ApiKey.findOne({
      where: { apiKey },
      // HANYA ambil kolom yang benar-benar ada di database Anda
      attributes: ['id', 'apiKey', 'userId'] 
    });

    if (!key) {
      return res.status(403).json({ message: 'API Key tidak valid' });
    }

    next();
  } catch (err) {
    // Log ini akan memberitahu kita jika masih ada error SQL
    console.error('API KEY ERROR:', err);
    res.status(500).json({ message: 'Server error detail: ' + err.message });
  }
};