import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { setAuthCookies } from "../utils/auth";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const API_BASE_URL = process.env.REACT_APP_API_URL || "http://localhost:5000";

function StartFree() {
  const [prefix, setprefix] = useState("Mr.");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");

  const [otpSent, setOtpSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const [resendCountdown, setResendCountdown] = useState(0);

  const navigate = useNavigate();

  useEffect(() => {
    if (error || successMsg) {
      const timer = setTimeout(() => {
        setError("");
        setSuccessMsg("");
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [error, successMsg]);

  useEffect(() => {
    if (resendCountdown > 0) {
      const timer = setTimeout(() => {
        setResendCountdown(resendCountdown - 1);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [resendCountdown]);

  // REGISTER + SEND OTP
  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");
    setSuccessMsg("");
    setLoading(true);

    const cleanPhone = phone.replace(/\D/g, "").slice(0, 10);

    if (cleanPhone.length !== 10) {
      setError("Please enter a valid 10-digit mobile number");
      setLoading(false);
      return;
    }

    if (!prefix) {
      setError("Prefix is required");
      setLoading(false);
      return;
    }

    if (!fullName) {
      setError("Full name is required");
      setLoading(false);
      return;
    }

    try {
      const response = await axios.post(
        `${API_BASE_URL}/api/register`,
        {
          fullName,
          prefix,
          email: email || null,
          phone: cleanPhone,
        },
        { headers: { "Content-Type": "application/json" } },
      );

      if (response.data.success) {
        setOtpSent(true);
        toast.success("OTP sent to your mobile! Please enter it below.");
        setResendCountdown(60);
      } else {
        toast.error(response.data.message || "Registration failed");
      }
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to register. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  // VERIFY OTP
  const handleVerify = async (e) => {
    e.preventDefault();
    setError("");
    setSuccessMsg("");
    setLoading(true);

    const cleanPhone = phone.replace(/\D/g, "").slice(0, 10);

    try {
      const response = await axios.post(
        `${API_BASE_URL}/api/verify-otp`,
        {
          phone: cleanPhone,
          otp: otp.replace(/\D/g, "").slice(0, 6),
        },
        { headers: { "Content-Type": "application/json" } },
      );

      if (response.data.success) {
        const { token } = response.data;

        // STORE TOKEN + PHONE + NAME IN COOKIES
        setAuthCookies(token, cleanPhone, fullName);

        // Update navbar instantly
        window.dispatchEvent(new Event("authChange"));

        toast.success("Account created successfully! Redirecting...");

        setTimeout(() => {
          navigate("/");
        }, 1200);
      } else {
        toast.error(response.data.message || "Invalid OTP");
      }
    } catch (err) {
      setError(
        err.response?.data?.message || "Verification failed. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  const handleResendOtp = () => {
    if (resendCountdown > 0) return;
    setOtp("");
    setError("");
    setOtpSent(false);
  };

  return (
    <>
      <section className="py-5 bg-light poppins-regular">
        <div className="container">
          <h1 className="display-5 fw-bold">
                Start Investing{" "}
                <span
                  style={{
                    background: "linear-gradient(135deg,#0068EF,#00A15A)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  Smarter Not Harder.
                </span>
              </h1>

              <p className="text-muted mt-3 mb-4">
                Continue your journey towards smarter investment decisions
              </p>
          <div className="row align-items-center">
            {/* LEFT CONTENT */}
            <div className="col-md-6 mb-4 order-2 order-md-1">
              <div className="d-flex mb-4">
                <div className="me-3">
                  <div className="bg-primary bg-opacity-10 text-primary rounded p-3">
                    <i className="fa-solid fa-briefcase"></i>
                  </div>
                </div>
                <div>
                  <h6 className="fw-semibold mb-1">B2B Marketplace</h6>
                  <p className="text-muted small mb-0">
                    Connect brokers, IBs, affiliates, signal providers, fintech
                    companies & agencies in one powerful ecosystem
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
                    Deliver high-quality, geo-targeted & conversion-ready trader
                    leads to brokers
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
                  <h6 className="fw-semibold mb-1">
                    Broker Comparison Service
                  </h6>
                  <p className="text-muted small mb-0">
                    Independent evaluation & ranking platform to help traders
                    choose the perfect broker
                  </p>
                </div>
              </div>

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
                      Trusted by brokers & fintech companies across India for
                      disciplined growth
                    </small>
                  </div>
                </div>
              </div>
            </div>{" "}
            {/* End Left Column */}
            {/* RIGHT FORM */}
            <div className="col-lg-5 offset-lg-1 order-1 order-md-2 mb-4">
              <div className="card shadow-sm border-0">
                <div className="card-body p-4">
                  <h4 className="fw-bold mb-1">Create Your Free Account</h4>
                  <p className="text-muted small mb-4">
                    Takes less than 60 seconds. No credit card required.
                  </p>

                  {error && <div className="alert alert-danger">{error}</div>}

                  <form onSubmit={otpSent ? handleVerify : handleRegister}>
                    {/* Prefix + Name in one row */}
                    <div className="row mb-3">
                      {/* Prefix */}
                      <div className="col-4">
                        <div className="form-floating">
                          <select
                            className="form-select"
                            value={prefix}
                            onChange={(e) => setprefix(e.target.value)}
                            disabled={otpSent || loading}
                            required
                          >
                            <option value="Mr.">Mr.</option>
                            <option value="Mrs.">Mrs.</option>
                            <option value="Miss.">Miss.</option>
                          </select>
                          <label>Prefix*</label>
                        </div>
                      </div>

                      {/* Name */}
                      <div className="col-8">
                        <div className="form-floating">
                          <input
                            type="text"
                            className="form-control"
                            placeholder="Name"
                            value={fullName}
                            onChange={(e) => setFullName(e.target.value)}
                            disabled={otpSent || loading}
                            required
                          />
                          <label>Name*</label>
                        </div>
                      </div>
                    </div>

                    {/* Email */}
                    <div className="form-floating mb-3">
                      <input
                        type="email"
                        className="form-control"
                        placeholder="Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        disabled={otpSent || loading}
                      />
                      <label>Email*</label>
                    </div>

                    {/* Phone */}
                    <div className="form-floating mb-4">
                      <input
                        type="tel"
                        className="form-control"
                        placeholder="Mobile"
                        value={phone}
                        onChange={(e) =>
                          setPhone(
                            e.target.value.replace(/\D/g, "").slice(0, 10),
                          )
                        }
                        disabled={otpSent || loading}
                        required
                      />
                      <label>Mobile*</label>
                    </div>

                    {otpSent && (
                      <>
                        {/* OTP */}
                        <div className="form-floating mb-4">
                          <input
                            type="text"
                            className="form-control"
                            placeholder="OTP"
                            value={otp}
                            onChange={(e) =>
                              setOtp(
                                e.target.value.replace(/\D/g, "").slice(0, 6),
                              )
                            }
                            maxLength={6}
                            disabled={loading}
                            required
                          />
                          <label>Enter OTP*</label>
                        </div>

                        <div className="text-end mb-3">
                          <button
                            type="button"
                            className="btn btn-link text-success p-0"
                            onClick={handleResendOtp}
                            disabled={resendCountdown > 0}
                          >
                            {resendCountdown > 0
                              ? `Resend in ${resendCountdown}s`
                              : "Resend OTP"}
                          </button>
                        </div>
                      </>
                    )}

                    <button
                      type="submit"
                      className="btn btn-success w-100 btn-lg"
                      disabled={
                        loading ||
                        (otpSent && otp.length < 6) ||
                        (!otpSent && !fullName)
                      }
                    >
                      {loading
                        ? "Processing..."
                        : otpSent
                          ? "Verify & Create Account"
                          : "Send OTP"}
                    </button>
                  </form>

                  <div className="text-center mt-3 small">
                    Already have an account?{" "}
                    <a href="/Login" className="text-success fw-semibold">
                      Login
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default StartFree;
