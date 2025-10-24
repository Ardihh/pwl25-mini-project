const express = require('express');
const dotenv = require('dotenv');
const logger = require('./middleware/logger');
const errorHandler = require('./middleware/errorHandler');
const studentRoutes = require('./routes/studentRoutes');
require('./config/db');

dotenv.config();

const app = express();
app.use(express.json());

// middleware
app.use(logger);

// routes
app.use('/students', studentRoutes);

// error handler (paling bawah)
app.use(errorHandler);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
