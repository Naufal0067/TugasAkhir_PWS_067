const crypto = require('crypto');
const { ApiKey } = require('../models');

exports.generateApiKey = async (userId) => {
  // Hapus API key lama jika ada
  await ApiKey.destroy({ where: { userId } });

  // Generate API key baru
  const newApiKey = crypto.randomBytes(32).toString('hex');

  // Simpan API key baru
  const apiKey = await ApiKey.create({
    apiKey: newApiKey,
    userId,
    isActive: true
  });

  return apiKey.apiKey;
};
