import React, { useEffect, useState } from "react";
import { useLocation, Link, useNavigate } from "react-router-dom";
import axios from "axios";
import PaymentForm from '../components/PaymentForm';

const API_BASE_URL = process.env.REACT_APP_API_URL || "http://localhost:5000";

function Checkout() {
  const location = useLocation();
  const navigate = useNavigate();

  // Try location.state first, fallback to localStorage
  const storedData = JSON.parse(localStorage.getItem("checkoutData"));
  const checkoutData = location.state || storedData;

  // Destructure checkoutData safely
  const { plan, duration, price, deploymentId } = checkoutData || {};

  // Always call hooks first
  const [user, setUser] = useState({ name: "", email: "", mobile: "" });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Redirect if no checkout data and save to localStorage
  useEffect(() => {
    if (!checkoutData) {
      navigate("/");
      return;
    }
    localStorage.setItem(
      "checkoutData",
      JSON.stringify({ plan, duration, price, deploymentId })
    );
  }, [checkoutData, plan, duration, price, deploymentId, navigate]);

  const getCookie = (name) => {
    const match = document.cookie.match(new RegExp("(^| )" + name + "=([^;]+)"));
    return match ? match[2] : null;
  };

  // Fetch user profile
  useEffect(() => {
    const fetchUserProfile = async () => {
      const phone = getCookie("phone");
      if (!phone) {
        setError("Phone number not found. Please login again.");
        setLoading(false);
        return;
      }

      try {
        const response = await axios.get(`${API_BASE_URL}/api/profile/${encodeURIComponent(phone)}`);
        if (response.data.success) {
          const p = response.data.profile;
          setUser({
            name: p.personalFullName || "N/A",
            email: p.personalEmail || "N/A",
            mobile: p.personalPhone || "N/A",
          });
        } else {
          setError(response.data.message || "Failed to load profile");
        }
      } catch (err) {
        setError(err.response?.data?.message || "Server error while fetching profile");
      } finally {
        setLoading(false);
      }
    };

    fetchUserProfile();
  }, []);

  // Prevent render if checkoutData is missing
  if (!checkoutData) return null;
  if (loading) return <div className="text-center py-5">Loading profile...</div>;
  if (error) return <div className="alert alert-danger mt-5">{error}</div>;

  return (
    <section className="py-5 poppins-regular">
      <div className="container">
        <div className="row text-center justify-content-center">
          <div className="col-md-4">
            <Link className="nav-link p-0" to="/">
              <img src="JD.svg" className="img-fluid" alt="logo" onClick={() => navigate("/")} />
            </Link>
          </div>
        </div>

        <div className="row mt-3 justify-content-center">
          <div className="col-md-4">
            <div className="card shadow-sm border-0 h-100">
              <div className="text-center p-3 bg-success bg-opacity-10">
                <h5 className="fw-semibold mb-3">
                  Your plan is <span className="text-danger">{plan}</span>
                </h5>
                <img src="/Aggressive.png" alt="gauge" className="img-fluid" style={{ maxWidth: "250px" }} />
                <p className="mt-2 text-success small mb-0">
                  {plan} is suitable for your profile.
                </p>
              </div>

              <div className="p-3">
                <h6 className="fw-semibold mb-3">Personal details</h6>
                <div className="d-flex justify-content-between mb-2"><span className="text-muted">Name</span><span>{user.name}</span></div>
                <div className="d-flex justify-content-between mb-2"><span className="text-muted">Email</span><span>{user.email}</span></div>
                <div className="d-flex justify-content-between mb-3"><span className="text-muted">Mobile</span><span>{user.mobile}</span></div>
                <hr />
                <div className="d-flex justify-content-between mt-3"><span>{duration} Plan</span><span>₹{price}</span></div>
                <hr />
                <div className="d-flex justify-content-between fw-semibold"><span>Total</span><span>₹{price}</span></div>

                <PaymentForm
                  price={price}
                  plan={plan}
                  duration={duration}
                  user={user}
                  deploymentId={deploymentId}
                  navigate={navigate}
                />

                <p className="text-center small text-muted mt-2">Secure Checkout Process</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Checkout;