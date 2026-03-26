import axios from "axios";
const API_BASE_URL = process.env.REACT_APP_API_URL || "http://localhost:5000";

function PaymentForm({ price, plan, duration, deploymentId, user }) {
  const handlePayment = async () => {
    try {
      const response = await axios.post(
        `${API_BASE_URL}/api/payment/create-checkout-session`,
        {
          price,
          plan,
          duration,
          deploymentId,
          phone: user.mobile,
        },
      );
      if (response.data.success) {
        window.location.href = response.data.url;
      }
    } catch (error) {
      console.error("Payment Error:", error);
    }
  };

  return (
    <button onClick={handlePayment} className="btn btn-success w-100 mt-3">
      Proceed to Payment
    </button>
  );
}

export default PaymentForm;
