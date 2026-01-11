const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const { User, ApiKey } = require('../models');

/**
 * =========================
 * REGISTER SERVICE
 * =========================
 */
exports.registerService = async ({ username, password, role }) => {
  if (!username || !password || !role) {
    throw new Error('Data register tidak lengkap');
  }

  // cek user sudah ada
  const existingUser = await User.findOne({ where: { username } });
  if (existingUser) {
    throw new Error('Username sudah terdaftar');
  }

  // hash password
  const hashedPassword = await bcrypt.hash(password, 10);

  // buat user
  const user = await User.create({
    username,
    password: hashedPassword,
    role
  });

  // 🔑 buat API key otomatis untuk USER
  if (role === 'user') {
    const apiKey = crypto.randomBytes(32).toString('hex');

    await ApiKey.create({
      user_id: user.id,
      api_key: apiKey
    });
  }

  return {
    message: 'Register berhasil'
  };
};

/**
 * =========================
 * LOGIN SERVICE
 * =========================
 */
exports.loginService = async ({ username, password }) => {
  console.log('SERVICE LOGIN INPUT:', username, password);

  const user = await User.findOne({ where: { username } });
  console.log('USER DARI DB:', user?.username);

  if (!user) return null;

  const valid = await bcrypt.compare(password, user.password);
  console.log('HASIL BCRYPT:', valid);

  if (!valid) return null;

  const token = jwt.sign(
    { id: user.id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: '1h' }
  );

  return {
    message: 'Login berhasil',
    token,
    role: user.role
  };
};


/**
 * =========================
 * GET API KEY (USER)
 * =========================
 */
exports.getApiKeyService = async (userId) => {
  const apiKey = await ApiKey.findOne({
    where: { user_id: userId }
  });

  if (!apiKey) {
    throw new Error('API Key tidak ditemukan');
  }

  return apiKey.api_key;
};
