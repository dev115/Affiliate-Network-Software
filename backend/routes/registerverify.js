const express = require('express');
const router = express.Router();
const db = require('../config/db');
const jwt = require('jsonwebtoken');

// Secret key for JWT (replace with a secure one in production)
const JWT_SECRET = 'your_secret_key_here';

// Verify OTP API
router.post('/', (req, res) => {
    const { phone, otp } = req.body;

    if (!phone || !otp) {
        console.log('[Verify OTP] Phone or OTP missing');
        return res.status(400).json({ success: false, message: 'Phone and OTP are required' });
    }

    // Fetch user by phone
    db.query('SELECT id, otp FROM softwareuser WHERE phone = ?', [phone], (err, results) => {
        if (err) {
            console.error('[Verify OTP] DB error:', err);
            return res.status(500).json({ success: false, message: 'Database error' });
        }

        if (results.length === 0) {
            console.log(`[Verify OTP] Phone not found: ${phone}`);
            return res.status(404).json({ success: false, message: 'Phone not registered' });
        }

        const user = results[0];

        // Check if OTP matches
        if (user.otp != otp) {
            console.log(`[Verify OTP] Invalid OTP for phone: ${phone}`);
            return res.status(400).json({ success: false, message: 'Invalid OTP' });
        }

        // OTP is valid, generate token
        const token = jwt.sign({ id: user.id, phone }, JWT_SECRET, { expiresIn: '1h' });

        // Remove OTP and store token
        db.query(
            'UPDATE softwareuser SET otp = NULL, token = ? WHERE phone = ?',
            [token, phone],
            (updateErr) => {
                if (updateErr) {
                    console.error('[Verify OTP] Failed to update token:', updateErr);
                    return res.status(500).json({ success: false, message: 'Failed to store token' });
                }

                console.log(`[Verify OTP] OTP verified for phone ${phone}. Token stored.`);

                res.json({
                    success: true,
                    message: 'OTP verified successfully',
                    token: token
                });
            }
        );
    });
});

module.exports = router;