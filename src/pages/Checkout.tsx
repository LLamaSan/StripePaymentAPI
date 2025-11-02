import { useState, useEffect } from 'react';
import ProductCard from "../components/ProductCard";
import { PRODUCT } from "../productInfo";
import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import CheckoutForm from "../components/CheckoutForm";

// This part is correct: Load Stripe with your *Publishable* Key
const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PK);
const Checkout = () => {
  // 1. We will store the client secret in state
  const [clientSecret, setClientSecret] = useState('');

  // This is the hardcoded amount from your old file.
  // We'll send this to the server.
  const paymentAmount = 1099;
  const paymentCurrency = "usd";

  // 2. When the component loads, call your local server to get the secret
  useEffect(() => {
    fetch('http://localhost:4000/payment', { // <-- This calls your new server.js
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        amount: paymentAmount,
        currency: paymentCurrency,
        email: 'test@example.com', // You can make this dynamic later
      }),
    })
      .then((res) => res.json())
      .then((data) => {
        // 3. Save the client secret from the server's response
        setClientSecret(data.client_secret);
      })
      .catch((error) => {
        console.error("Error fetching client secret:", error);
      });
  }, []); // The empty [] means this runs only once

  // 4. We must pass the clientSecret to the <Elements> options
  const options = {
    clientSecret: clientSecret,
    // You can keep your appearance settings
    appearance: {
      theme: 'stripe',
    },
  };

  return (
    <div className="flex container mt-8 flex-col max-w-4xl">
      <ProductCard {...PRODUCT} />
      
      {/* 5. Only show the form *after* we have the client secret */}
      {clientSecret && (
        <Elements stripe={stripePromise} options={options}>
          <CheckoutForm />
        </Elements>
      )}
    </div>
  );
};

export default Checkout;