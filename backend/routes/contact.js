const express = require('express');
const router = express.Router();
const db = require('../config/db');

// Contact Us API
router.post('/', (req, res) => {
    const { name, email, mobile, message } = req.body;

    // Validation
    if (!name || !mobile || !message) {
        console.log('[ContactUs] Missing required fields');
        return res.status(400).json({
            success: false,
            message: 'Name, mobile and message are required'
        });
    }

    // Insert contact message
    db.query(
        'INSERT INTO softwarecontactus (name, email, mobile, message, createdAt, updatedAt) VALUES (?, ?, ?, ?, NOW(), NOW())',
        [name, email || null, mobile, message],
        (err, result) => {
            if (err) {
                console.error('[ContactUs] DB error:', err);
                return res.status(500).json({
                    success: false,
                    message: 'Database error'
                });
            }

            console.log(`[ContactUs] New message received from: ${mobile}`);

            res.json({
                success: true,
                message: 'Your message has been sent successfully'
            });
        }
    );
});

module.exports = router;