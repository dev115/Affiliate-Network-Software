const express = require('express');
const router = express.Router();
const db = require('../config/db2');

// Set a default employee ID (must exist in your employees table)
const DEFAULT_EMPLOYEE_ID = 1;

router.post('/', (req, res) => {
    const { prefix, fullName, phone, email } = req.body;

    if (!prefix || !fullName || !phone || !email) {
        console.log('[UserDetails] Missing required fields');
        return res.status(400).json({
            success: false,
            message: 'prefix, fullName, phone and email are required'
        });
    }

    // Check if user already exists
    db.query('SELECT * FROM users WHERE phone = ?', [phone], (err, users) => {
        if (err) {
            console.error('[UserDetails] DB error:', err);
            return res.status(500).json({ success: false, message: 'Database error', error: err.message });
        }

        if (users.length > 0) {
            // User exists, update
            const user = users[0];
            db.query(
                'UPDATE users SET prefix = ?, fullName = ?, email = ?, updatedAt = NOW() WHERE phone = ?',
                [prefix, fullName, email, phone],
                (updateErr) => {
                    if (updateErr) {
                        console.error('[UserDetails] Failed to update user:', updateErr);
                        return res.status(500).json({ success: false, message: 'Failed to update user' });
                    }

                    console.log(`[UserDetails] Existing user updated: ${phone}`);
                    return res.json({
                        success: true,
                        message: 'User updated successfully',
                        employeeId: user.employeeId,
                        fullName
                    });
                }
            );
        } else {
            // New user, insert
            db.query(
                'INSERT INTO users (employeeId, prefix, fullName, phone, email, createdAt, updatedAt) VALUES (?, ?, ?, ?, ?, NOW(), NOW())',
                [DEFAULT_EMPLOYEE_ID, prefix, fullName, phone, email],
                (insertErr, insertResult) => {
                    if (insertErr) {
                        console.error('[UserDetails] Failed to insert user:', insertErr);
                        return res.status(500).json({ success: false, message: 'Failed to register user' });
                    }

                    const employeeId = DEFAULT_EMPLOYEE_ID;
                    console.log(`[UserDetails] New user registered: ${phone}`);
                    return res.json({
                        success: true,
                        message: 'User registered successfully',
                        employeeId,
                        fullName
                    });
                }
            );
        }
    });
});

module.exports = router;