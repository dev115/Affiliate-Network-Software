import { useEffect, useState, useRef } from "react";
import { useLocation, Link } from "react-router-dom";
import axios from "axios";
import dayjs from "dayjs";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import { toast } from "react-toastify";

const API_BASE_URL = process.env.REACT_APP_API_URL || "http://localhost:5000";

function ConfirmationUser() {
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const sessionId = params.get("session_id");

  const cardRef = useRef(null);
  const ranOnce = useRef(false);

  const [paymentData, setPaymentData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (ranOnce.current) return;
    ranOnce.current = true;

    const verifyPayment = async () => {
      if (!sessionId) {
        setError("Session ID missing");
        setLoading(false);
        return;
      }

      try {
        const res = await axios.get(
          `${API_BASE_URL}/api/paymentuser/verify-payment/${sessionId}`,
        );

        const data = res.data;

        if (data.success) {
          setPaymentData(data);
          toast.success("Payment successful!");
        } else {
          toast.error(data.message || "Payment not completed");
          setError(data.message || "Payment failed");
        }
      } catch (err) {
        console.error("Verification Error:", err);
        setError("Failed to verify payment");
        toast.error("Payment verification failed. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    verifyPayment();
  }, [sessionId]);

  const downloadPDF = async () => {
    if (!cardRef.current) return;

    const canvas = await html2canvas(cardRef.current, {
      scale: 4,
      ignoreElements: (el) => el.classList.contains("no-print"),
    });

    const imgData = canvas.toDataURL("image/png");

    const pdf = new jsPDF("p", "pt", "a4");
    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();
    const ratio = Math.min(
      pageWidth / canvas.width,
      pageHeight / canvas.height,
    );

    pdf.addImage(
      imgData,
      "PNG",
      0,
      0,
      canvas.width * ratio,
      canvas.height * ratio,
    );
    pdf.save(`payment_${dayjs().format("YYYYMMDD_HHmmss")}.pdf`);
  };

  if (loading)
    return <p className="text-center py-5">Verifying your payment...</p>;

  if (error)
    return (
      <div className="text-center py-5 text-danger">
        <p>{error}</p>
        <Link to="/" className="btn btn-dark mt-3">
          Back to Home
        </Link>
      </div>
    );

  const session = paymentData?.session;

  //   const serviceId = session?.metadata?.serviceId || "N/A";
  const serviceName = session?.metadata?.serviceName || "N/A"; // ✅ use service name
  const employeeId = session?.metadata?.employeeId || "N/A";
  const userName = session?.metadata?.userName || "User";
  const userEmail = session?.metadata?.userEmail || "user@email.com";
  const price = session?.amount_total ? session.amount_total / 100 : 0;
  const transactionId = session?.payment_intent || "N/A";

  return (
    <section className="bg-light min-vh-100 d-flex align-items-center py-5">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-5 col-md-7">
            <div className="card shadow-lg border-0" ref={cardRef}>
              <div className="card-body p-4">
                <div className="text-center mb-4">
                  <h2 className="text-success fw-bold">Payment Successful</h2>
                  <p className="text-muted mb-0">
                    Thank you <strong>{userName}</strong> for your purchase
                  </p>
                </div>

                <hr />

                <div className="text-center mb-3">
                  <h5 className="fw-semibold">
                    <i className="fa-solid fa-circle-check text-success"></i>{" "}
                    Payment Receipt
                  </h5>
                </div>

                <div className="list-group list-group-flush">
                  {/* <div className="list-group-item d-flex justify-content-between">
                    <span className="text-muted">Service ID</span>
                    <strong>{serviceId}</strong>
                  </div> */}
                  {/* <div className="list-group-item d-flex justify-content-between">
                    <span className="text-muted">Employee ID</span>
                    <strong>{employeeId}</strong>
                  </div> */}
                  <div className="list-group-item d-flex justify-content-between">
                    <span className="text-muted">Service</span>
                    <strong>{serviceName}</strong>
                  </div>
                  <div className="list-group-item d-flex justify-content-between">
                    <span className="text-muted">Payment Date</span>
                    <span>{dayjs().format("DD MMM YYYY, hh:mm A")}</span>
                  </div>
                  <div className="list-group-item d-flex justify-content-between">
                    <span className="text-muted">Transaction ID</span>
                    <span className="text-break">{transactionId}</span>
                  </div>
                  <div className="list-group-item d-flex justify-content-between">
                    <span className="text-muted">Total Paid</span>
                    <h5 className="mb-0 text-dark">₹{price}</h5>
                  </div>
                </div>

                <hr />

                <p className="text-center small text-muted mb-3">
                  Receipt sent to <strong>{userEmail}</strong>
                </p>

                <div className="d-grid gap-2 no-print">
                  <button onClick={downloadPDF} className="btn btn-primary">
                    Download Receipt
                  </button>
                  <Link to="/" className="btn btn-outline-dark">
                    Back to Home
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ConfirmationUser;
