import React from "react";
import axios from "axios";

const API_BASE_URL = process.env.REACT_APP_API_URL || "http://localhost:5000";

function PaymentFormUser({ price, serviceId, phone }) {

  const handlePayment = async () => {
    console.log({ price, serviceId, phone });

    if (!price || !serviceId || !phone) {
      console.error("Missing required payment info");
      return;
    }

    try {
      const res = await axios.post(
        `${API_BASE_URL}/api/paymentuser/create-checkout-session`,
        { price, serviceId, phone }
      );

      if (res.data.success) {
        window.location.href = res.data.url;
      } else {
        console.error(res.data.message);
      }

    } catch (err) {
      console.error("Payment Error:", err);
    }
  };

  return (
    <button onClick={handlePayment} className="btn btn-primary w-100 mt-3">
      Proceed to Payment
    </button>
  );
}

export default PaymentFormUser;