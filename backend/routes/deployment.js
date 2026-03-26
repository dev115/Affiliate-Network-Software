const express = require('express');
const router = express.Router();
const db = require('../config/db');

// GET deployment info by phone with left join
router.get('/:phone', (req, res) => {
  const { phone } = req.params;

  if (!phone || phone.trim() === '') {
    return res.status(400).json({
      success: false,
      message: 'Phone number is required'
    });
  }

  const deploymentQuery = `
    SELECT 
      d.name AS deploymentName,   
      s.depStartDate,
      s.depEndDate
    FROM softwareuser s
    LEFT JOIN deployment d
      ON s.deploymentId = d.id
    WHERE s.phone = ?
    LIMIT 100;
  `;

  db.query(deploymentQuery, [phone], (err, result) => {
    if (err) {
      console.error('[DB Error - fetch deployment with user]', err);
      return res.status(500).json({
        success: false,
        message: 'Database error while fetching deployment info'
      });
    }

    if (result.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'No deployment info found for this phone number'
      });
    }

    return res.json({
      success: true,
      data: result
    });
  });
});

module.exports = router;