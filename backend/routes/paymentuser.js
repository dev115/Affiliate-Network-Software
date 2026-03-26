const express = require('express');
const router = express.Router();
const Stripe = require('stripe');
const db = require('../config/db2');
const util = require('util');

// Promisify db.query for async/await usage
const query = util.promisify(db.query).bind(db);

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

// ----------------- CREATE CHECKOUT SESSION -----------------
router.post('/create-checkout-session', async (req, res) => {
  console.log(">>> HIT CREATE-CHECKOUT-SESSION <<<", req.body);

  const { price, serviceId, phone } = req.body;

  if (!price || !serviceId || !phone) {
    return res.status(400).json({
      success: false,
      message: 'Price, serviceId, and phone are required'
    });
  }

  try {
    // Get user
    const results = await query(
      `SELECT id, fullName, email, employeeId FROM users WHERE phone = ?`,
      [phone]
    );

    if (results.length === 0) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    const user = results[0];

    if (!user.employeeId) {
      return res.status(400).json({ success: false, message: 'Employee not assigned' });
    }

    // Get service name
    const serviceResult = await query(
      `SELECT name FROM services WHERE id = ?`,
      [serviceId]
    );

    if (serviceResult.length === 0) {
      return res.status(404).json({ success: false, message: "Service not found" });
    }

    const serviceName = serviceResult[0].name;

    // Create Stripe checkout session
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      customer_email: user.email,
      line_items: [
        {
          price_data: {
            currency: 'inr',
            product_data: { name: `Service Payment - ${serviceName}` },
            unit_amount: price * 100
          },
          quantity: 1
        }
      ],
      mode: 'payment',
      success_url: `${process.env.CLIENT_URL}/confirmationuser?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.CLIENT_URL}/checkout`,
      metadata: {
        userId: user.id.toString(),
        employeeId: user.employeeId.toString(),
        serviceId: serviceId.toString(),
        serviceName: serviceName,       // ✅ service name included
        userName: user.fullName,
        userEmail: user.email,
        phone: phone
      }
    });

    console.log("Stripe session created:", session.id);

    return res.json({
      success: true,
      url: session.url
    });

  } catch (err) {
    console.error("CREATE CHECKOUT ERROR:", err);
    return res.status(500).json({ success: false, message: err.message || "Server error" });
  }
});

// ----------------- VERIFY PAYMENT -----------------
router.get('/verify-payment/:sessionId', async (req, res) => {
  const { sessionId } = req.params;

  if (!sessionId) {
    return res.status(400).json({ success: false, message: "Session ID is required" });
  }

  try {
    console.log("Verifying Stripe session:", sessionId);

    const session = await stripe.checkout.sessions.retrieve(
      sessionId,
      { expand: ['line_items'] }
    );

    if (!session) {
      return res.status(404).json({ success: false, message: "Stripe session not found" });
    }

    if (session.payment_status !== 'paid') {
      return res.json({ success: false, message: "Payment not completed" });
    }

    // Validate metadata
    const metadata = session.metadata;
    if (!metadata) {
      return res.status(400).json({ success: false, message: "Payment metadata missing" });
    }

    const { userId, employeeId, serviceId } = metadata;
    const transactionId = session.payment_intent;
    if (!transactionId) {
      return res.status(400).json({ success: false, message: "Payment intent missing" });
    }

    const amount = session.amount_total / 100;

    // Save payment in DB if not already present
    try {
      const existing = await query(
        "SELECT id FROM payments WHERE transactionId = ? LIMIT 1",
        [transactionId]
      );

      if (existing.length === 0) {
        await query(
          `INSERT INTO payments
          (userId, employeeId, serviceId, paymentMethod, totalAmount, paidAmount, status, transactionId, paymentDate, createdAt, updatedAt)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?, NOW(), NOW(), NOW())`,
          [userId, employeeId, serviceId, "Stripe", amount, amount, "Success", transactionId]
        );

        await query(
          "UPDATE users SET status = 'Client', updatedAt = NOW() WHERE id = ?",
          [userId]
        );
      }
    } catch (dbErr) {
      console.error("DB ERROR during verification:", dbErr);
      return res.status(500).json({ success: false, message: "Database error during payment save" });
    }

    res.json({ success: true, session });

  } catch (err) {
    console.error("❌ VERIFY ERROR:", err);
    res.status(500).json({ success: false, message: err.message || "Internal server error" });
  }
});

module.exports = router;