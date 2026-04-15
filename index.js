const express = require('express');
const authRoutes = require('./routes/authRoutes');
require('dotenv').config();

const connectDB = require('./config/db');

const app = express();

app.use(express.json());

connectDB();

app.use('/api/auth', authRoutes);

app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});