require("dotenv").config();
const express = require('express');
const cors = require('cors');
const path = require('path');

// Import routes
const otpRoute = require('./routes/send-otp');
const verifyRoute = require('./routes/verify-otp');
const logoutRoute = require('./routes/logout');
const registerRoute = require('./routes/register');
const contactRoutes = require('./routes/contact');
const userdetailsRoutes = require('./routes/userdetails');
const profileRoutes = require('./routes/profile');
const deploymentRoutes = require('./routes/deployment');
const softwareproductserviceRoutes = require('./routes/softwareproductservice');
const packageRoutes = require('./routes/package');
const paymentRoutes = require('./routes/payment');
const paymentuserRoutes = require('./routes/paymentuser');
const rateLimitMiddleware = require('./middleware/rateLimitMiddleware')

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(rateLimitMiddleware);

// Serve uploads folder for images
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Routes
app.use('/api/send-otp', otpRoute);
app.use('/api/verify-otp', verifyRoute);
app.use('/api/logout', logoutRoute);
app.use('/api/register', registerRoute);
app.use('/api/contact', contactRoutes);
app.use('/api/userdetails', userdetailsRoutes);
app.use('/api/profile', profileRoutes);
app.use('/api/deployment', deploymentRoutes);
app.use('/api/softwareProductService', softwareproductserviceRoutes);
app.use('/api/packages', packageRoutes);
app.use('/api/payment', paymentRoutes);
app.use('/api/paymentuser', paymentuserRoutes);

// Test route
app.get('/api/test', (req, res) => {
  res.json({ ok: true, message: 'Server alive' });
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`[Server] Listening on http://localhost:${PORT}`);
});