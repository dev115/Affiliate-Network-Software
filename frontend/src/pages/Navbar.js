import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";
import "font-awesome/css/font-awesome.min.css";
import { toast } from "react-toastify";
import { useLocation } from "react-router-dom";

//  Import from your auth.js
import {
  getCookie,
  getUserName,
  isLoggedIn as isUserLoggedIn,
  clearAuthCookies,
} from "../utils/auth";



function MyNavbar() {
  const navigate = useNavigate();
  const location = useLocation();

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [userName, setUserName] = useState("");

  const API_BASE_URL = process.env.REACT_APP_API_URL || "http://localhost:5000";

  useEffect(() => {
  setIsLoggedIn(isUserLoggedIn());
  setUserName(getDisplayName());
}, [location]);

  const getDisplayName = () => {
    // 1. Try new auth.js way (recommended)
    let name = getUserName();
    if (name) return name;

    // 2. Fallback to old plain "username" cookie (your previous login probably uses this)
    const oldName = getCookie("username");
    return oldName || "";
  };

  // Check login + name on load + listen for auth changes
  useEffect(() => {
    setIsLoggedIn(isUserLoggedIn());
    setUserName(getDisplayName()); // ← Now gets "Dev" correctly → shows "D"

    const handleAuthChange = () => {
      setIsLoggedIn(isUserLoggedIn());
      setUserName(getDisplayName());
    };

    window.addEventListener("authChange", handleAuthChange);
    return () => window.removeEventListener("authChange", handleAuthChange);
  }, []);

  // Logout (clears BOTH new and old cookies)
  const handleLogout = async () => {
    const token = getCookie("token");

    try {
      if (token) {
        await axios.post(
          `${API_BASE_URL}/api/logout`,
          {},
          { headers: { Authorization: `Bearer ${token}` } },
        );
      }
    } catch (err) {
      console.error("[Logout] API call failed:", err);
    }

    toast.info("Logging out...");

    setTimeout(() => {
      clearAuthCookies();

      // Also clear old username cookie (for safety)
      document.cookie = "username=; path=/; max-age=0; SameSite=Strict";

      window.dispatchEvent(new Event("authChange"));
      setExpanded(false);
      window.location.href = "/";
    }, 1200);
  };

  const confirmLogout = () => {
    setShowLogoutModal(false);
    handleLogout();
  };

  const handleNavClick = (path) => {
    navigate(path);
    setExpanded(false);
  };

  return (
    <>
      <nav className="navbar navbar-expand-md bg-white sticky-top shadow-sm py-2 poppins-regular">
        <div className="container ">
          {/* Logo */}
          <span
            className="navbar-brand"
            onClick={() => handleNavClick("/")}
            style={{ cursor: "pointer" }}
          >
            <img
              src="JD.svg"
              alt="Logo"
              // height="40"
            />
          </span>

          {/* Mobile Toggle */}
          <button
            className="navbar-toggler"
            type="button"
            onClick={() => setExpanded(!expanded)}
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          {/* Menu */}
          <div className={`collapse navbar-collapse ${expanded ? "show" : ""}`}>
            <ul className="navbar-nav mx-auto">
              <li className="nav-item">
                <span
                  className="nav-link text-dark"
                  onClick={() => handleNavClick("/")}
                >
                  <i className="fa fa-home me-1"></i> Home
                </span>
              </li>

              <li className="nav-item">
                <span
                  className="nav-link text-dark"
                  onClick={() => handleNavClick("/package")}
                >
                  <i className="fa fa-tags me-1"></i> Plans & Pricing
                </span>
              </li>

              <li className="nav-item">
                <span
                  className="nav-link text-dark"
                  onClick={() => handleNavClick("/Services")}
                >
                  <i className="fa-solid fa-user-tag me-1"></i> Services
                </span>
              </li>

              <li className="nav-item">
                <span
                  className="nav-link text-dark"
                  onClick={() => handleNavClick("/Contect")}
                >
                  <i className="fa fa-headset me-1"></i> Contact Us
                </span>
              </li>

              {/* Mobile Buttons */}
              {!isLoggedIn ? (
                <>
                  <li className="nav-item d-md-none">
                    <span
                      className="nav-link  text-dark"
                      onClick={() => handleNavClick("/Startfree")}
                    >
                      <i className="fa-solid fa-circle-play me-2"></i>
                      Start Free
                    </span>
                  </li>

                  <li className="nav-item d-md-none">
                    <span
                      className="nav-link  text-dark"
                      onClick={() => handleNavClick("/login")}
                    >
                      <i className="fa fa-sign-in me-2"></i>
                      Login
                    </span>
                  </li>
                </>
              ) : (
                <li className="nav-item d-md-none">
                  {/* <span
                    className="nav-link text-danger"
                    onClick={() => setShowLogoutModal(true)}
                  >
                    Logout
                  </span> */}
                </li>
              )}
            </ul>

            {/* Right Side - Avatar with FIRST LETTER */}
            <div className="d-flex align-items-center">
              {!isLoggedIn ? (
                <>
                  <button
                    className="btn btn-dark me-2 rounded-3 d-none d-md-block"
                    onClick={() => handleNavClick("/Startfree")}
                  >
                    Start Free
                  </button>

                  <button
                    className="btn btn-outline-dark rounded-3 d-none d-md-block"
                    onClick={() => handleNavClick("/login")}
                  >
                    <i className="fa fa-sign-in me-1"></i> Login
                  </button>
                </>
              ) : (
                <div className="dropdown ">
                  <button
                    className="btn rounded-circle d-flex align-items-center justify-content-center text-white"
                    type="button"
                    data-bs-toggle="dropdown"
                    style={{
                      width: "40px",
                      height: "40px",
                      fontWeight: "bold",
                      fontSize: "18px",
                      background:
                        "linear-gradient(135deg, #0068EF 0%, #00A15A 100%)",
                      border: "none",
                    }}
                  >
                    {userName ? userName.charAt(0).toUpperCase() : "U"}
                  </button>

                  <ul className="dropdown-menu dropdown-menu-start dropdown-menu-md-end">
                    <li>
                      <button
                        className="dropdown-item text-black"
                        onClick={() => handleNavClick("/profile")}
                      >
                        <i className="fa-solid fa-user me-2"></i>{" "}
                        Profile
                      </button>
                    </li>
                    <li>
                      <button
                        className="dropdown-item text-black"
                        onClick={() => handleNavClick("/Deployment")}
                      >
                        <i className="fa-solid fa-address-card me-2"></i>{" "}
                        My Deployment
                      </button>
                    </li>

                    <li>
                      <button
                        className="dropdown-item text-danger"
                        onClick={() => setShowLogoutModal(true)}
                      >
                        <i className="fa fa-sign-out me-2"></i> Logout
                      </button>
                    </li>
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Logout Modal */}
      {showLogoutModal && (
        <>
          <div className="modal fade show d-block" tabIndex="-1">
            <div className="modal-dialog modal-dialog-centered">
              <div className="modal-content">
                <div className="modal-header">
                  <h5 className="modal-title">Confirm Logout</h5>
                  <button
                    className="btn-close"
                    onClick={() => setShowLogoutModal(false)}
                  ></button>
                </div>

                <div className="modal-body text-center">
                  <p>Are you sure you want to logout?</p>
                </div>

                <div className="modal-footer justify-content-center">
                  <button
                    className="btn btn-secondary"
                    onClick={() => setShowLogoutModal(false)}
                  >
                    Cancel
                  </button>

                  <button className="btn btn-danger" onClick={confirmLogout}>
                    Logout
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="modal-backdrop fade show"></div>
        </>
      )}
    </>
  );
}

export default MyNavbar;
