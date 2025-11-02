// Add this to server/server.js

// This loads your Stripe key from a .env file
require('dotenv').config();
const express = require('express');
const app = express();
const cors = require('cors');
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY); // Your key

app.use(express.json());
app.use(cors()); // Allow your React app to call this

// This one endpoint REPLACES the Aircode 'payment.ts' function
app.post('/payment', async (req, res) => {
  // Get data from your React app
  const { amount, currency, email } = req.body;

  console.log(`Creating payment intent for ${amount} ${currency}`);

  try {
    const paymentIntent = await stripe.paymentIntents.create({
      amount,
      currency,
      // We don't have a database, but we can add the email to the description
      description: `Payment for ${email}`,
    });

    // Send the secret back to the frontend
    res.status(200).json({
      client_secret: paymentIntent.client_secret,
    });
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: e.message });
  }
});

app.listen(4000, () => console.log('Local backend server running on port 4000'));



app.post('/payment', async (req, res) => {
  const { amount, currency, email } = req.body;
  
  console.log(`\nAttempting to create payment intent for: ${email}`);

  try {
    const paymentIntent = await stripe.paymentIntent.create({
      amount,
      currency,
      description: `Test payment for ${email}`,
      receipt_email: email,
    });

    console.log("-----------------------------------------");
    console.log("✅ PAYMENT INTENT CREATED SUCCESSFULLY");
    console.log("  User Email:", email);
    console.log("  Amount:", `${amount / 100} ${currency.toUpperCase()}`);
    console.log("  Payment ID:", paymentIntent.id);
    console.log("-----------------------------------------");

    res.status(200).json({
      client_secret: paymentIntent.client_secret,
    });

  } catch (e) {
    console.error("-----------------------------------------");
    console.error("❌ STRIPE ERROR:", e.message);
    console.error("  User Email:", email);
    console.error("-----------------------------------------");
    
    res.status(500).json({ message: e.message });
  }
});