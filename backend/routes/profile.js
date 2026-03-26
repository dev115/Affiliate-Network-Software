const express = require('express');
const router = express.Router();
const db = require('../config/db');

router.get('/:phone', (req, res) => {
  const { phone } = req.params;

  if (!phone || phone.trim() === '') {
    return res.status(400).json({
      success: false,
      message: 'Phone number is required'
    });
  }

  const profileQuery = `
    SELECT 
      -- Personal Info with prefix merged
      CONCAT(
          COALESCE(s.prefix, ''), 
          CASE 
              WHEN s.prefix IS NOT NULL AND s.prefix != '' THEN ' '
              ELSE ''
          END,
          s.fullName
      ) AS personalFullName,
      s.email AS personalEmail,
      s.phone AS personalPhone
    FROM softwareUser s
    WHERE s.phone = ?
    LIMIT 100;
  `;

  db.query(profileQuery, [phone], (err, profileResult) => {
    if (err) {
      console.error('[DB Error - find profile]', err);
      return res.status(500).json({
        success: false,
        message: 'Database error while fetching profile'
      });
    }

    if (profileResult.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'No user profile found with this phone number'
      });
    }

    const profile = profileResult[0];

    return res.json({
      success: true,
      profile: profile
    });
  });
});

module.exports = router;