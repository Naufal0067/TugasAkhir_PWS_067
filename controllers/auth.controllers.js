const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const { User, ApiKey } = require('../models');

exports.register = async (req, res) => {
  try {
    const { username, password, role } = req.body;
    const hash = await bcrypt.hash(password, 10);
    await User.create({ username, password: hash, role });
    res.json({ message: 'Register success' });
  } catch (err) {
    console.error('Register error:', err);
    res.status(500).json({ message: 'Gagal register', error: err.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { username, password } = req.body;
    const user = await User.findOne({ where: { username } });
    if (!user) return res.status(401).json({ message: 'Login gagal' });

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) return res.status(401).json({ message: 'Login gagal' });

    const token = jwt.sign(
      { id: user.id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '1d' }
    );

    res.json({
      token,
      role: user.role,
      userId: user.id
    });
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ message: 'Gagal login', error: err.message });
  }
};

// GENERATE API KEY (MENGGUNAKAN UPSERT AGAR LEBIH STABIL)
exports.generateApiKey = async (req, res) => {
  try {
    const userId = req.user.id; 
    const newKey = crypto.randomBytes(32).toString('hex');

    // Menggunakan upsert: Update jika sudah ada userId yang sama, Insert jika belum ada.
    // Ini jauh lebih aman daripada destroy lalu create (menghindari duplikasi baris).
    await ApiKey.upsert({
      userId: userId,
      apiKey: newKey,
    });

    res.json({ 
      message: 'Generate API Key Berhasil',
      apiKey: newKey 
    });
  } catch (err) {
    console.error('Generate API key error:', err);
    res.status(500).json({ message: 'Gagal generate API key', error: err.message });
  }
};

// GET API KEY
exports.getApiKey = async (req, res) => {
  try {
    const data = await ApiKey.findOne({ 
      where: { userId: req.user.id },
      attributes: ['apiKey'] // Pastikan hanya mengambil kolom yang diperlukan
    });
    
    res.json({ apiKey: data ? data.apiKey : null });
  } catch (err) {
    console.error('Get API key error:', err);
    res.status(500).json({ message: 'Gagal ambil API key', error: err.message });
  }
};

exports.logout = (req, res) => {
  res.json({ message: 'Logout success' });
};