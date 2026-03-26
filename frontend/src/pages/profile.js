import React, { useEffect, useState } from "react";
import axios from "axios";

const API_BASE_URL = process.env.REACT_APP_API_URL || "http://localhost:5000";

function Profile() {

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [user, setUser] = useState({
    name: "",
    email: "",
    phone: "",
  });

  // Get cookie helper
  const getCookie = (name) => {
    const match = document.cookie.match(
      new RegExp("(^| )" + name + "=([^;]+)")
    );
    return match ? match[2] : null;
  };

  useEffect(() => {
    const fetchProfile = async () => {
      const phone = getCookie("phone");

      if (!phone) {
        setError("Phone number not found. Please login again.");
        setLoading(false);
        return;
      }

      try {
        const response = await axios.get(
          `${API_BASE_URL}/api/profile/${encodeURIComponent(phone)}`
        );

        if (response.data.success) {
          const p = response.data.profile;

          setUser({
            name: p.personalFullName || "N/A",
            email: p.personalEmail || "N/A",
            phone: p.personalPhone || "N/A",
          });
        } else {
          setError(response.data.message || "Failed to load profile");
        }
      } catch (err) {
        setError(
          err.response?.data?.message || "Failed to fetch profile from server"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  // Loading UI
  if (loading) {
    return (
      <div className="container py-5 text-center">
        <div className="spinner-border text-success"></div>
        <p className="mt-3 text-muted">Loading your profile...</p>
      </div>
    );
  }

  // Error UI
  if (error) {
    return (
      <div className="container mt-5">
        <div className="alert alert-danger">{error}</div>
      </div>
    );
  }

  return (
    <>
    <section className="py-4">
    <div className="container py-4">
 
     <h4 className="fw-bold mb-4">User Profile</h4>

      {/* Personal Info */}
      <div className="card border-0 shadow-sm">
        <div className="card-body bg-light border-start border-5 rounded-3 border-success p-4">
          <h5 className="mb-4">
            <i className="fa-solid fa-id-badge me-2"></i>
            Personal Information
          </h5>

          <div className="row g-3">
            <div className="col-md-4">
              <small className="text-dark">
                <i className="fa-solid fa-circle-user me-2 text-info"></i>Name
              </small>
              <h6>{user.name}</h6>
            </div>

            <div className="col-md-4">
              <small className="text-dark">
                <i className="fa-solid fa-envelope me-2 text-warning"></i>Email
              </small>
              <h6>{user.email}</h6>
            </div>

            <div className="col-md-4">
              <small className="text-dark">
                <i className="fa-solid fa-phone me-2 text-success"></i>Phone
              </small>
              <h6>+91 {user.phone}</h6>
            </div>
          </div>
        </div>
      </div>

      {/* Info message */}
      <div className="alert alert-info mt-4">
        <i className="fa fa-info-circle me-2"></i>
        To edit or update your profile details, please contact your communicator.
      </div>
    </div>
    </section>
    </>
  );
}

export default Profile;