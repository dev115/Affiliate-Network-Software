const express = require('express');
const router = express.Router();
const db = require('../config/db');
const jwt = require('jsonwebtoken');

const JWT_SECRET = 'your_secret_key'; // Replace with your real secret

router.post('/', (req, res) => {
    const { phone, otp } = req.body;

    if (!phone || !otp) {
        console.log('[OTP Verify] Phone or OTP missing');
        return res.status(400).json({ success: false, message: 'Phone and OTP required' });
    }

    db.query(
        'SELECT id, fullName, otp FROM softwareuser WHERE phone = ?',
        [phone],
        (err, results) => {
            if (err) {
                console.error('[OTP Verify] DB error:', err);
                return res.status(500).json({ success: false, message: 'Database error' });
            }

            if (results.length === 0) {
                console.log(`[OTP Verify] Phone not found: ${phone}`);
                return res.json({ success: false, message: 'Phone not registered' });
            }

            const user = results[0];

            if (user.otp != otp) {
                console.log(`[OTP Verify] Invalid OTP for phone: ${phone}`);
                return res.json({ success: false, message: 'Invalid OTP' });
            }

            // OTP is valid, generate token
            const token = jwt.sign({ id: user.id, phone }, JWT_SECRET, { expiresIn: '1h' });

            db.query(
                'UPDATE softwareuser SET otp = NULL, token = ? WHERE phone = ?',
                [token, phone],
                (updateErr) => {
                    if (updateErr) {
                        console.error('[OTP Verify] Failed to store token:', updateErr);
                        return res.status(500).json({ success: false, message: 'Failed to store token' });
                    }

                    console.log(`[OTP Verify] OTP verified for phone ${phone}. Token: ${token}`);
                    res.json({
                        success: true,
                        message: 'OTP verified successfully',
                        token: token,
                        fullName: user.fullName   
                    });
                }   
            );
        }
    );
});

module.exports = router;