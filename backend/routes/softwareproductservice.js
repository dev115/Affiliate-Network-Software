// routes/softwareproductservice.js
const express = require('express');
const router = express.Router();
const db = require('../config/db2');
const path = require('path');
const fs = require('fs');

// GET all software products
router.get('/', (req, res) => {
  const query = `
    SELECT id, category, name, description, price, status, imgurl, createdAt
    FROM services;
  `;

  db.query(query, (err, results) => {
    if (err) {
      console.error("DB Error:", err);
      return res.status(500).json({ success: false, message: "Database query failed" });
    }

    const host = `${req.protocol}://${req.get('host')}/uploads/`;

    const products = results.map((p) => {
      const filePath = path.join(__dirname, '../uploads', p.imgurl || '');

      return {
        ...p,
        imgurl: p.imgurl && fs.existsSync(filePath) ? host + p.imgurl : null
      };
    });

    console.log("Products with image URLs:", products); // 🔥 DEBUG

    res.json({
      success: true,
      products
    });
  });
});

module.exports = router;