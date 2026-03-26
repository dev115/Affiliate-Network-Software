const express = require('express');
const router = express.Router();
const db = require('../config/db');

// Logout API
router.post('/', (req, res) => {
    const authHeader = req.headers['authorization'];
    if (!authHeader) {
        console.log('[Logout] No authorization header provided');
        return res.status(400).json({ success: false, message: 'Token required' });
    }

    const token = authHeader.split(' ')[1]; // Expect "Bearer <token>"
    if (!token) {
        console.log('[Logout] No token found in header');
        return res.status(400).json({ success: false, message: 'Token required' });
    }

    // First, get the user ID associated with the token
    db.query(
        'SELECT id FROM softwareuser WHERE token = ?',
        [token],
        (err, results) => {
            if (err) {
                console.error('[Logout] DB error:', err);
                return res.status(500).json({ success: false, message: 'Database error' });
            }

            if (results.length === 0) {
                console.log('[Logout] Token not found in database');
                return res.status(400).json({ success: false, message: 'Invalid token' });
            }

            const userId = results[0].id;

            // Now remove the token
            db.query(
                'UPDATE softwareuser SET token = NULL WHERE id = ?',
                [userId],
                (err2, result) => {
                    if (err2) {
                        console.error('[Logout] DB error:', err2);
                        return res.status(500).json({ success: false, message: 'Database error' });
                    }

                    console.log(`[Logout] successfully for user ID ${userId}`);
                    res.json({ success: true, message: `Logged out successfully (User ID: ${userId})` });
                }
            );
        }
    );
});

module.exports = router;