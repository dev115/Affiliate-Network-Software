import React, { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import "@fortawesome/fontawesome-free/css/all.min.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { setAuthCookies } from "../utils/auth";
import { toast } from "react-toastify";

const API_BASE_URL = process.env.REACT_APP_API_URL || "http://localhost:5000";

function Login() {
  const [step, setStep] = useState(1);
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  // Auto clear messages
  useEffect(() => {
    if (error || successMsg) {
      const timer = setTimeout(() => {
        setError("");
        setSuccessMsg("");
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [error, successMsg]);

  // Send OTP
  const handleSendOtp = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const cleanPhone = phone.replace(/\D/g, "").slice(0, 10);

    if (cleanPhone.length !== 10) {
      setError("Please enter a valid 10-digit mobile number");
      setLoading(false);
      return;
    }

    try {
      const response = await axios.post(`${API_BASE_URL}/api/send-otp`, {
        phone: cleanPhone,
      });

      if (response.data.success) {
        setStep(2);
        toast.success(`OTP sent to ${cleanPhone}`);
        // Optionally, you can store fullName temporarily if needed
        localStorage.setItem("fullNameTemp", response.data.fullName);
      } else {
        toast.error(response.data.message || "Failed to send OTP");
      }
    } catch (err) {
      setError(err.response?.data?.message || "Failed to send OTP. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Verify OTP
  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const cleanPhone = phone.replace(/\D/g, "").slice(0, 10);

    try {
      const response = await axios.post(
        `${API_BASE_URL}/api/verify-otp`,
        {
          phone: cleanPhone,
          otp: otp.replace(/\D/g, "").slice(0, 6),
        },
        { headers: { "Content-Type": "application/json" } }
      );

      if (response.data.success) {
        const { token, fullName } = response.data;

        // Store token, phone, fullName in cookies
        setAuthCookies(token, cleanPhone, fullName);

        // Notify other components about login
        window.dispatchEvent(new Event("authChange"));

        toast.success("Login Successful!");

        setTimeout(() => {
          navigate("/");
        }, 1200);
      } else {
        toast.error(response.data.message || "Invalid OTP");
      }
    } catch (err) {
      setError(err.response?.data?.message || "Verification failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-5 poppins-regular">
      <div className="container">
        <h1 className="display-5 fw-bold ">
              Welcome Back{" "}
              <span
                style={{
                  background: "linear-gradient(135deg,#0068EF,#00A15A)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Investor.
              </span>
            </h1>
            <p className="text-muted mt-3 mb-4">
              Login to your account and continue your journey towards smarter
              investments
            </p>
        <div className="row align-items-center">
          {/* LEFT CONTENT */}
          <div className="col-md-6 mb-4 order-2 order-md-1">
            {/* Features */}
            <div className="d-flex mb-4">
              <div className="me-3">
                <div className="bg-primary bg-opacity-10 text-primary rounded p-3">
                  <i className="fa-solid fa-briefcase"></i>
                </div>
              </div>
              <div>
                <h6 className="fw-semibold mb-1">B2B Marketplace</h6>
                <p className="text-muted small mb-0">
                  Connect brokers, IBs, affiliates, signal providers & fintech
                  companies in one ecosystem
                </p>
              </div>
            </div>

            <div className="d-flex mb-4">
              <div className="me-3">
                <div className="bg-success bg-opacity-10 text-success rounded p-3">
                  <i className="fa-solid fa-laptop"></i>
                </div>
              </div>
              <div>
                <h6 className="fw-semibold mb-1">Lead Generation Platform</h6>
                <p className="text-muted small mb-0">
                  Deliver high-quality, geo-targeted trader leads to brokers
                </p>
              </div>
            </div>

            <div className="d-flex mb-4">
              <div className="me-3">
                <div className="bg-info bg-opacity-10 text-info rounded p-3">
                  <i className="fa-solid fa-chart-bar"></i>
                </div>
              </div>
              <div>
                <h6 className="fw-semibold mb-1">Broker Comparison Service</h6>
                <p className="text-muted small mb-0">
                  Independent ranking platform helping traders choose the
                  perfect broker
                </p>
              </div>
            </div>

            {/* User Trust */}
            <div className="bg-success bg-opacity-10 rounded p-4 mt-4">
              <div className="d-flex align-items-center">
                <div className="me-3 d-flex">
                  <img
                    src="https://i.pravatar.cc/40?u=1"
                    alt=""
                    className="rounded-circle border border-2 border-white"
                    width="36"
                    height="36"
                  />
                  <img
                    src="https://i.pravatar.cc/40?u=2"
                    alt=""
                    className="rounded-circle border border-2 border-white ms-n2"
                    width="36"
                    height="36"
                  />
                  <img
                    src="https://i.pravatar.cc/40?u=3"
                    alt=""
                    className="rounded-circle border border-2 border-white ms-n2"
                    width="36"
                    height="36"
                  />
                  <img
                    src="https://i.pravatar.cc/40?u=4"
                    alt=""
                    className="rounded-circle border border-2 border-white ms-n2"
                    width="36"
                    height="36"
                  />
                </div>
                <div>
                  <div className="fw-semibold fs-5">
                    Join 5000+ Smart Partners
                  </div>
                  <small className="text-muted">
                    Trusted by brokers & fintech companies across India
                  </small>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT LOGIN FORM */}
          <div className="col-lg-5 offset-lg-1 order-1 order-md-2 mb-4">
            <div className="card shadow-sm border-1">
              <div className="card-body p-4">
                <h4 className="fw-bold mb-1 text-center">Login to Your Account</h4>
                <p className="text-muted small mb-4 text-center">
                  Enter your phone number to receive OTP
                </p>

                {error && <div className="alert alert-danger">{error}</div>}
                {successMsg && <div className="alert alert-success">{successMsg}</div>}

                <form onSubmit={step === 1 ? handleSendOtp : handleVerifyOtp}>
                  {step === 1 && (
                    <div className="form-floating mb-4 ">
                      <input
                        type="tel"
                        className="form-control form-control-lg"
                        placeholder="Mobile*"
                        value={phone}
                        onChange={(e) =>
                          setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))
                        }
                        required
                      />
                      <label>Enter the Registered Mobile Number*</label>
                    </div>
                  )}

                  {step === 2 && (
                    <div className="form-floating mb-4">
                      <input
                        type="text"
                        className="form-control form-control-lg"
                        placeholder="Enter OTP*"
                        value={otp}
                        onChange={(e) =>
                          setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))
                        }
                        maxLength={6}
                        required
                      />
                      <label>Enter OTP*</label>
                    </div>
                  )}

                  <button
                    type="submit"
                    className="btn btn-success w-100 btn-lg fw-semibold"
                    disabled={loading}
                  >
                    {loading
                      ? "Processing..."
                      : step === 1
                      ? "Send OTP"
                      : "Verify OTP & Login"}
                  </button>
                </form>

                <div className="text-center mt-3 small">
                  Don't have an account?{" "}
                  <a
                    href="/Startfree"
                    className="text-success fw-semibold text-decoration-none"
                  >
                    Create Account
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Login;