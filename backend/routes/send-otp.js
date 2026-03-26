const express = require('express');
const router = express.Router();
const db = require('../config/db');

router.post('/', (req, res) => {
    const { phone } = req.body;

    if (!phone) {
        console.log('[OTP] No phone number provided');
        return res.status(400).json({ success: false, message: 'Phone number required' });
    }

    db.query('SELECT id,fullName FROM softwareuser WHERE phone = ?', [phone], (err, results) => {

        if (err) {
            console.error('[OTP] DB error:', err);
            return res.status(500).json({ success: false, message: 'Database error' });
        }

        if (results.length === 0) {
            console.log(`[OTP] Phone not found: ${phone}`);
            return res.json({
                success: false,
                message: 'Please create an account first'
            });
        }

       const user = results[0]; // get the first user
const fullName = user.fullName; // extract fullName
        const otp = Math.floor(100000 + Math.random() * 900000);

        db.query(
            'UPDATE softwareuser SET otp = ? WHERE phone = ?',
            [otp, phone],
            (updateErr) => {

                if (updateErr) {
                    console.error('[OTP] Failed to update OTP in DB for phone:', phone, updateErr);
                    return res.status(500).json({
                        success: false,
                        message: 'Failed to generate OTP'
                    });
                }

                console.log(`[OTP] OTP for phone ${phone} is: ${otp}`);
                
                res.json({
                    success: true,
                    message: 'OTP sent successfully',
                    otp: otp,
                    fullName:fullName
                });

            }
        );
    });
});

module.exports = router;