import React, { useState } from "react";
import {
  PaymentElement,
  useStripe,
  useElements,
} from "@stripe/react-stripe-js";
import { PRODUCT } from "../productInfo";

const CheckoutForm = () => {
  const stripe = useStripe();
  const elements = useElements();

  const [errorMessage, setErrorMessage] = useState<string | undefined>("");
  const [email, setEmail] = useState("");

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (elements == null || stripe == null) {
      return;
    }

    // Trigger form validation and wallet collection
    const { error: submitError } = await elements.submit();
    if (submitError) {
      // Show error to your customer
      setErrorMessage(submitError.message);
      return;
    }

   
    const { error } = await stripe.confirmPayment({
      
      elements,
      
      confirmParams: {
        return_url: `${window.location.origin}/success`,
        
        receipt_email: email,
      },
    });

    if (error) {
      // details incomplete)
      setErrorMessage(error.message);
    } else {
      // Your customer will be redirected to your `return_url`.
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="px-4 py-4 mt-5 border rounded mx-1"
    >
      <div className="mb-3">
        <label htmlFor="email-input">Email</label>
        <div>
          <input
            type="email"
            id="email-input"
            placeholder="johndoe@gmail.com"
            className="p-3 w-full bg-white text-black rounded-[5px] border border-gray-300 focus:border-indigo-500 focus:ring-indigo-500"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required 
          />
        </div>
      </div>
      <PaymentElement />
      <div className="flex">
        <button
  type="submit"
  disabled={!stripe || !elements}
  className="w-full bg-indigo-500 text-white font-bold text-lg py-3 rounded-lg shadow-lg 
             hover:bg-indigo-600 
             focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:ring-opacity-75
             transition-all duration-300 ease-in-out
             transform hover:-translate-y-0.5
             disabled:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed"
>
  Pay ${PRODUCT.price}
</button>
        {/* Show error message to your customers */}
        {errorMessage && <div>{errorMessage}</div>}
      </div>
    </form>
  );
};

export default CheckoutForm;