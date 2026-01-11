require('dotenv').config();
const express = require('express');
const path = require('path');
const app = express();

console.log('JWT_SECRET:', process.env.JWT_SECRET);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// =======================
// STATIC FILES
// =======================
app.use(express.static(path.join(__dirname, 'public')));

// ROOT → LOGIN
app.get('/', (req, res) => {
  res.redirect('/login.html');
});

// =======================
// API ROUTES
// =======================
app.use('/api', require('./routes/auth-routes'));
app.use('/api', require('./routes/jadwalroutes'));


// =======================
// DATABASE
// =======================
const { sequelize } = require('./models');
sequelize.authenticate()
  .then(() => console.log('✅ Database connected'))
  .catch(err => console.error('❌ Database error:', err));

// =======================
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
