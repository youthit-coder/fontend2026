import React, { useState } from "react";

function PaymentButton({ product }) {
  const [isProcessing, setIsProcessing] = useState(false);

  const handlePayment = async () => {
    if (!product || !product.price) {
      alert("Invalid product!");
      return;
    }

    setIsProcessing(true);

    try {
      // 1️⃣ Call your backend to get a payment token
      const res = await fetch("http://localhost:5000/api/bkash/create-payment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount: product.price, productId: product.id }),
      });

      const data = await res.json();

      if (!data.paymentID) {
        alert("Payment initialization failed!");
        setIsProcessing(false);
        return;
      }

      // 2️⃣ Call bKash popup
      window.bKash.init({
        paymentMode: 'checkout',
        paymentRequest: {
          amount: product.price.toString(),
          intent: 'sale',
          orderId: data.paymentID, // backend generated
        },
        createRequest: function(request) {
          return fetch("http://localhost:5000/api/bkash/create-payment", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ amount: product.price, productId: product.id }),
          })
          .then(res => res.json())
          .then(data => ({ paymentID: data.paymentID }))
          .catch(err => alert("Create payment error: " + err));
        },
        executeRequestOnAuthorization: function() {
          return fetch("http://localhost:5000/api/bkash/execute-payment", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ paymentID: data.paymentID }),
          })
          .then(res => res.json())
          .then(executeData => {
            if (executeData.status === "success") {
              alert("Payment Successful!");
            } else {
              alert("Payment failed!");
            }
          });
        },
        onClose: function() {
          setIsProcessing(false);
          alert("Payment popup closed.");
        }
      });

      window.bKash.requestPayment();
    } catch (err) {
      console.error(err);
      alert("Something went wrong with payment!");
    }
  };

  return (
    <button onClick={handlePayment} disabled={isProcessing}>
      {isProcessing ? "Processing..." : "Pay with bKash"}
    </button>
  );
}

export default PaymentButton;
