const express = require("express");
const app = express();
const pool = require('./db')
const dotenv = require("dotenv");
const cors = require("cors");

const PORT = process.env.PORT || 5000;


dotenv.config();

app.use(cors());
app.use(express.json());

const authRoutes = require('./routes/authRoutes')
const adminRoutes = require('./routes/adminRoutes')
const userRoutes = require('./routes/userRoutes')
const storeOwnerRoutes = require('./routes/storeOwnerRoutes')
const ratingRoutes  = require('./routes/ratingRoutes')
const storeRoutes  = require('./routes/storeRoutes')

// Routes
app.use('/api/auth', authRoutes)
app.use('/api/admin', adminRoutes)
app.use('/api/user', userRoutes)
app.use('/api/rating', ratingRoutes)
app.use('/api/store-owner', storeOwnerRoutes)
app.use('/api/store', storeRoutes)

pool.connect()
  .then(() => console.log('✅ Connected to PostgreSQL database'))
  .catch((err) => console.error('❌ Error connecting to PostgreSQL database:', err));


app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
