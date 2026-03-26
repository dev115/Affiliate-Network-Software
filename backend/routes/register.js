const express = require('express');
const router = express.Router();
const db = require('../config/db');

// Helper function to generate OTP
function generateOTP() {
    return Math.floor(100000 + Math.random() * 900000);
}

// Register user and send OTP
router.post('/', (req, res) => {
    const { fullName, prefix, email, phone } = req.body;

    if (!fullName || !prefix || !phone) {
        console.log('[Register] Missing required fields');
        return res.status(400).json({ success: false, message: 'Full name, prefix, and phone are required' });
    }

    // Check if phone already exists
    db.query('SELECT id FROM softwareuser WHERE phone = ?', [phone], (err, results) => {
        if (err) {
            console.error('[Register] DB error:', err);
            return res.status(500).json({ success: false, message: 'Database error' });
        }

        if (results.length > 0) {
            console.log(`[Register] Phone already exists: ${phone}`);
            return res.json({ success: false, message: 'Phone number already registered' });
        }

        const otp = generateOTP();

        // Insert new user with OTP
        db.query(
            'INSERT INTO softwareuser (fullName, prefix, email, phone, otp, createdAt, updatedAt) VALUES (?, ?, ?, ?, ?, NOW(), NOW())',
            [ fullName, prefix, email || null, phone, otp ],
            (insertErr, insertResult) => {
                if (insertErr) {
                    console.error('[Register] Failed to insert user:', insertErr);
                    return res.status(500).json({ success: false, message: 'Failed to create user' });
                }

                console.log(`[Register] New user registered: ${phone}, OTP: ${otp}`);

                res.json({
                    success: true,
                    message: 'User registered successfully. OTP sent.',
                    otp: otp
                });
            }
        );
    });
});

module.exports = router;