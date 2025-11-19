const express = require('express');
const cors = require('cors');
const pool = require('./db');

const loginRoutes = require('./Login/loginRoutes');
const signupRoutes = require('./Signup/signupRoutes');  // ✅ Added
const userRoutes = require('./Users/userRoutes');
const productRoutes = require('./Product/productRoutes');
const orderRoutes = require('./Order/orderRoutes');

const app = express();

app.use(cors());
app.use(express.json());

// DB Connection Test
(async () => {
  try {
    const connection = await pool.getConnection();
    console.log('✅ Database connected successfully!');
    connection.release();
  } catch (err) {
    console.error('❌ Database connection failed:', err.message);
  }
})();

// Routes
app.use('/login', loginRoutes);
app.use('/signup', signupRoutes);   // ✅ Added signup route
app.use('/users', userRoutes);
app.use('/inventory', productRoutes);
app.use('/orders', orderRoutes);

app.get('/', (req, res) => {
  res.send('🚀 Server running with Login, Signup, Users, Inventory & Orders APIs');
});

const PORT = 5000;
app.listen(PORT, () => console.log(`🔥 Server running on port ${PORT}`));
