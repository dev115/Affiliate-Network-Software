const express = require('express');
const router = express.Router();
const db = require('../config/db');

// Get all active packages
router.get('/', (req, res) => {

    const query = `
        SELECT 
            id,
            name,
            description,
            price,
            duration,
            status
        FROM deployment
        WHERE status = 'Active'
        ORDER BY id ASC
    `;

    db.query(query, (err, results) => {

        if (err) {
            console.error('[Package] DB error:', err);
            return res.status(500).json({
                success: false,
                message: 'Database error'
            });
        }

        console.log('[Package] Packages fetched:', results.length);

        res.json({
            success: true,
            message: 'Packages fetched successfully',
            data: results
        });

    });
});

module.exports = router;