const express = require('express');
const router = express.Router();
const Stripe = require('stripe');
const db = require('../config/db');

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

/* =========================
   HELPER TO FORMAT DATES
========================= */
const formatDate = (date) => {
    return date.toISOString().slice(0, 19).replace('T', ' ');
};

/* =========================
   CREATE STRIPE SESSION
========================= */
router.post('/create-checkout-session', async (req, res) => {

    const { price, plan, duration, deploymentId, phone } = req.body;

    if (!price || !plan || !duration || !phone) {
        return res.status(400).json({
            success: false,
            message: 'Price, plan, duration and phone are required'
        });
    }

    try {

        const normalizedPhone = phone.replace('+91', '').replace(/\s/g, '');
        console.log("[Payment] Searching user with phone:", normalizedPhone);

        db.query(
            `SELECT id, fullName, email, phone
             FROM softwareuser
             WHERE REPLACE(phone,'+91','') = ?`,
            [normalizedPhone],
            async (err, results) => {

                if (err) {
                    console.error("[Payment] DB error:", err);
                    return res.status(500).json({
                        success: false,
                        message: 'Database error'
                    });
                }

                if (results.length === 0) {
                    console.log("[Payment] User not found:", normalizedPhone);
                    return res.status(404).json({
                        success: false,
                        message: 'User not found'
                    });
                }

                const user = results[0];

                try {
                    const session = await stripe.checkout.sessions.create({
                        payment_method_types: ['card'],
                        customer_email: user.email,
                        line_items: [
                            {
                                price_data: {
                                    currency: 'inr',
                                    product_data: {
                                        name: `${plan} Plan (${duration})`
                                    },
                                    unit_amount: price * 100
                                },
                                quantity: 1
                            }
                        ],
                        mode: 'payment',
                        success_url: `${process.env.CLIENT_URL}/confirmation?session_id={CHECKOUT_SESSION_ID}`,
                        cancel_url: `${process.env.CLIENT_URL}/checkout`,
                        metadata: {
                            userId: user.id,
                            deploymentId: deploymentId || null,
                            duration,
                            plan,
                            userName: user.fullName,
                            userEmail: user.email
                        }
                    });

                    console.log("[Payment] Stripe session created:", session.id);
                    res.json({ success: true, url: session.url });

                } catch (stripeError) {
                    console.error("[Payment] Stripe error:", stripeError);
                    res.status(500).json({
                        success: false,
                        message: "Stripe session creation failed"
                    });
                }

            }
        );

    } catch (error) {
        console.error("[Payment] Server error:", error);
        res.status(500).json({
            success: false,
            message: "Payment initialization failed"
        });
    }

});

/* =========================
   VERIFY PAYMENT
========================= */
router.get('/verify-payment/:sessionId', async (req, res) => {

    try {

        const session = await stripe.checkout.sessions.retrieve(req.params.sessionId);

        if (session.payment_status !== 'paid') {
            return res.json({
                success: false,
                message: "Payment not completed"
            });
        }

        const userId = parseInt(session.metadata.userId);
        const deploymentId = session.metadata.deploymentId;
        const duration = session.metadata.duration;
        const transactionId = session.payment_intent;

        const startDate = new Date();
        const endDate = new Date();

        if (duration.includes("Month")) {
            const months = parseInt(duration);
            endDate.setMonth(endDate.getMonth() + months);
        }

        if (duration.includes("Year")) {
            const years = parseInt(duration);
            endDate.setFullYear(endDate.getFullYear() + years);
        }

        const formattedStartDate = formatDate(startDate);
        const formattedEndDate = formatDate(endDate);

        // Check duplicate payment
        db.query(
            "SELECT id FROM softwarepayment WHERE transactionId = ?",
            [transactionId],
            (err, existing) => {

                if (err) {
                    return res.status(500).json({
                        success: false,
                        message: "Database error"
                    });
                }

                if (existing.length > 0) {
                    return res.json({
                        success: true,
                        message: "Payment already verified",
                        payment_status: session.payment_status,
                        amount_total: session.amount_total,
                        payment_intent: session.payment_intent,
                        metadata: session.metadata
                    });
                }

                // Save payment
                db.query(
                    `INSERT INTO softwarepayment
                    (userId, deploymentId, paymentMethod, totalAmount, paidAmount, status, transactionId, paymentDate, createdAt, updatedAt)
                    VALUES (?, ?, ?, ?, ?, ?, ?, NOW(), NOW(), NOW())`,
                    [
                        userId,
                        deploymentId,
                        "stripe",
                        session.amount_total / 100,
                        session.amount_total / 100,
                        "Successfull",
                        transactionId
                    ],
                    (insertErr) => {

                        if (insertErr) {
                            console.error("Insert Error:", insertErr);
                            return res.status(500).json({
                                success: false,
                                message: "Payment save failed"
                            });
                        }

                        // Update softwareuser with deploymentId, startDate, endDate
                        db.query(
                            `UPDATE softwareuser
                             SET deploymentId = ?, depStartDate = ?, depEndDate = ?
                             WHERE id = ?`,
                            [deploymentId, formattedStartDate, formattedEndDate, userId],
                            (userUpdateErr) => {

                                if (userUpdateErr) {
                                    console.error("User Update Error:", userUpdateErr);
                                }

                                res.json({
                                    success: true,
                                    message: "Payment verified and user updated successfully",
                                    payment_status: session.payment_status,
                                    amount_total: session.amount_total,
                                    payment_intent: session.payment_intent,
                                    metadata: session.metadata
                                });

                            }
                        );

                    }
                );

            }
        );

    } catch (error) {
        console.error("[Verify Payment] Stripe error:", error);
        res.status(500).json({
            success: false,
            message: "Payment verification failed"
        });
    }

});

module.exports = router;