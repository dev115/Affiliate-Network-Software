import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "aos/dist/aos.css";
import AOS from "aos";
import { useEffect, useState } from "react";
import "@fortawesome/fontawesome-free/css/all.min.css";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Cookies from "js-cookie";

const API_BASE_URL = process.env.REACT_APP_API_URL || "http://localhost:5000";

function Package() {
  const navigate = useNavigate();

  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Plan UI config
  const planConfigs = {
    "Cloud SaaS": {
      icon: "fa-cloud",
      color: "primary",
      headerBg: "bg-primary-subtle",
      textColor: "text-primary",
      features: [
        "Lead upload up to 15",
        "Instant platform deployment",
        "Automatic updates & maintenance",
        "Scalable cloud infrastructure",
        "Global accessibility",
      ],
    },
    "Local Platform": {
      icon: "fa-server",
      color: "danger",
      headerBg: "bg-danger-subtle",
      textColor: "text-danger",
      features: [
        "Lead upload up to 25",
        "Complete data ownership",
        "On-premise deployment",
        "Custom integrations",
        "Enhanced security control",
      ],
    },
    "Hybrid Platform": {
      icon: "fa-cloud-arrow-up",
      color: "success",
      headerBg: "bg-success-subtle",
      textColor: "text-success",
      features: [
        "Lead upload up to infinity",
        "Cloud + on-premise integration",
        "Flexible data management",
        "Improved performance and control",
        "Scalable architecture",
      ],
    },
  };

  const formatPrice = (price) => `₹${Number(price).toLocaleString("en-IN")}`;

  useEffect(() => {
    AOS.init({
      duration: 1000,
      easing: "ease-in-out",
      once: true,
    });

    const fetchPackages = async () => {
      try {
        const response = await axios.get(`${API_BASE_URL}/api/packages`);

        if (response.data.success) {
          setPackages(response.data.data || []);
        } else {
          setError(response.data.message || "Failed to fetch packages");
        }
      } catch (err) {
        setError(
          err.response?.data?.message ||
            "Failed to fetch packages. Please try again.",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchPackages();
  }, []);

  // Subscribe Button Handler
  const handleSubscribe = (pkg) => {
    const phone = Cookies.get("phone");

    // If not logged in → redirect to login
    if (!phone) {
      navigate("/login");
      return;
    }

    const selected = document.querySelector(
      `input[name="plan-${pkg.id}"]:checked`,
    );

    const duration = selected
      ? selected.nextSibling.textContent.trim()
      : "6 Months";

    const priceText = selected
      ? selected.nextSibling.nextSibling.textContent
          .replace(/[₹,/]/g, "")
          .replace("Months", "")
          .trim()
      : "0";

    navigate("/Checkout", {
      state: {
        plan: pkg.name,
        duration: duration,
        price: parseInt(priceText),
        phone: phone,
        deploymentId: pkg.id,
      },
    });
  };

  return (
    <>
      {/* Section 1 */}
      <section className="py-5 poppins-regular" data-aos="fade-left">
        <div className="container">
          <div className="row">
            <div className="col-md-12">
              <div className="fw-semibold card py-2 px-4 rounded-5 shadow-sm border-0 d-inline-block">
                <i className="fa-solid fa-gears"></i> Our Deployment
              </div>

              <h1 className="display-6 mt-3 poppins-thin-italic">
                Flexible Platform Deployment Solutions
              </h1>

              <p className="mb-0 mt-1 text-muted">
                Choose the deployment model that best fits your business,
                security, and scalability needs
              </p>
            </div>
          </div>

          <div className="row mt-4">
            {/* Error */}
            {error && (
              <div className="col-12 mb-3">
                <div className="alert alert-danger text-center">{error}</div>
              </div>
            )}

            {/* Loading */}
            {loading ? (
              <div className="col-12 text-center py-5">
                <div className="spinner-border text-primary"></div>
                <p className="mt-3 text-muted">
                  Loading deployment packages...
                </p>
              </div>
            ) : packages.length === 0 ? (
              <div className="col-12 text-center py-5 text-muted">
                No active deployment packages available.
              </div>
            ) : (
              packages.map((pkg, index) => {
                const config = planConfigs[pkg.name] || {
                  icon: "fa-question-circle",
                  color: "secondary",
                  headerBg: "bg-secondary-subtle",
                  textColor: "text-secondary",
                  features: ["Contact support for details"],
                };

                return (
                  <div
                    key={pkg.id}
                    className={`col-md-4 ${index > 0 ? "mt-md-0 mt-3" : ""}`}
                  >
                    <div className="card h-100 border rounded-3 d-flex flex-column">
                      {/* Header */}
                      <div className={`p-3 ${config.headerBg} rounded-top-3`}>
                        <div className="d-flex align-items-center">
                          <i
                            className={`fa-solid ${config.icon} fa-2x ${config.textColor} me-2`}
                          ></i>
                          <h5>{pkg.name}</h5>
                        </div>

                        {/* Plan Options */}
                        <div className="text-start mt-3">
                          <div className="form-check d-flex justify-content-between align-items-center mb-2">
                            <input
                              className="form-check-input"
                              type="radio"
                              name={`plan-${pkg.id}`}
                              id={`plan-${pkg.id}-6`}
                              defaultChecked
                            />
                            <label
                              className="form-check-label flex-grow-1 ms-2"
                              htmlFor={`plan-${pkg.id}-6`}
                            >
                              6 Months
                            </label>
                            <strong>{formatPrice(pkg.price)}</strong>
                          </div>

                          <div className="form-check d-flex justify-content-between align-items-center d-none">
                            <input
                              className="form-check-input"
                              type="radio"
                              name={`plan-${pkg.id}`}
                              id={`plan-${pkg.id}-auto`}
                            />
                            <label
                              className="form-check-label flex-grow-1 ms-2"
                              htmlFor={`plan-${pkg.id}-auto`}
                            >
                              Auto Subscription
                            </label>
                            <strong>{formatPrice(pkg.price)} / 6 Months</strong>
                          </div>
                        </div>

                        {/* Subscribe Button */}
                        <button
                          className="btn btn-dark mt-3 w-100"
                          onClick={() => handleSubscribe(pkg)}
                        >
                          Subscribe
                        </button>
                      </div>

                      {/* Features */}
                      <div className="p-3 flex-grow-1">
                        <p className="small mb-3">{pkg.description}</p>

                        {config.features.map((feature, fIndex) => (
                          <div key={fIndex} className="mt-2">
                            <i className="fa-solid fa-circle-check text-success me-2"></i>
                            <small>{feature}</small>
                          </div>
                        ))}
                      </div>

                      {/* Contact */}
                      <div className="bg-secondary bg-opacity-25 text-center py-2 rounded-bottom-3">
                        <small className="text-dark">
                          For any query contact{" "}
                          <i className="fa-solid fa-phone text-success"></i> +91
                          8000 816 688
                        </small>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </section>

      {/*section 2*/}
      <section className="py-5 poppins-regular d-none" data-aos="fade-up">
        <div className="container ">
          <div className="row align-items-center">
            {/* LEFT COLUMN  */}
            <div className="col-12 col-lg-6 text-muted">
              <div className="card border border-2 rounded-pill  mb-4 d-inline-block"></div>

              <h1 className="fw-bold display-5 mb-3 text-dark">
                Smart Dashboard Experience
              </h1>

              <p className="text-muted mb-3">
                Everything you need to make informed investment decisions,
                <br /> all in one place.
              </p>
              <ul className="list-unstyled text-start mb-3 mt-4">
                <li className="mb-2">
                  <small>
                    <i className="fa-solid fa-circle-check text-success me-2"></i>
                    Leads Overview Section
                  </small>
                </li>

                <li className="mb-2">
                  <small>
                    <i className="fa-solid fa-circle-check text-success me-2"></i>
                    Payments Section
                  </small>
                </li>

                <li className="mb-2">
                  <small>
                    <i className="fa-solid fa-circle-check text-success me-2"></i>
                    User Support Section
                  </small>
                </li>

                <li className="mb-2">
                  <small>
                    <i className="fa-solid fa-circle-check text-success me-2"></i>
                    Leads Chart
                  </small>
                </li>
                <li className="mb-2">
                  <small>
                    <i className="fa-solid fa-circle-check text-success me-2"></i>
                    Payment Overview Chart
                  </small>
                </li>
                <li className="mb-2">
                  <small>
                    <i className="fa-solid fa-circle-check text-success me-2"></i>
                    Relation Manager Contact Card
                  </small>
                </li>
              </ul>
              <button
                onClick={() => navigate("/package")}
                className="btn btn-dark rounded-3 d-flex align-items-center mt-4 mb-4"
              >
                Get Started <i className="fas fa-arrow-right ms-2"></i>
              </button>
            </div>

            {/* RIGHT COLUMN  */}
            <div
              className="col-lg-6 d-lg-block "
              style={{
                background: "linear-gradient(90deg, #0182C3, #00A15A)",
                borderRadius: "1rem",
                padding: "1rem",
              }}
            >
              <div className="position-relative w-100">
                {/* Device Frame with AOS flip animation */}
                <div
                  data-aos="flip-left"
                  style={{
                    background: "white",
                    borderRadius: "1rem",
                    padding: "1rem",
                    border: "1px solid lightgray",
                    boxShadow: "0 0.5rem 1rem rgba(0,0,0,0.15)",
                    perspective: "1000px",
                  }}
                >
                  <img
                    src="1.png"
                    alt="EquityPandit Advisor Dashboard"
                    className="img-fluid"
                    style={{
                      width: "100%",
                      borderRadius: "1rem",
                    }}
                  />
                </div>

                {/* Floating Badge */}
                <div
                  className="position-absolute top-0 end-0 translate-middle-y bg-success text-white px-3 py-1 rounded-pill shadow-sm me-4"
                  style={{ fontSize: "0.85rem" }}
                >
                  Live Advisor Portal
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3 */}
      <section className="py-5 poppins-regular">
        <div className="container">
          <div className="card p-4 shadow-sm border-1">
            <div className="row align-items-center">
              <div className="col-md-6">
                <h2 className="fw-semibold">
                  Real-Time Delivery: Your Exclusive View of Website Activity
                </h2>

                <p className="mb-4 mt-2">
                  All your premium Website Activity are delivered instantly and
                  securely via the official Affiliate Network.
                </p>

                <ul className="list-unstyled">
                  <li className="mb-2 fw-bold text-muted">
                    <i className="fa-solid fa-circle-check text-success me-2"></i>
                    User-Friendly
                  </li>

                  <li className="mb-2 fw-bold text-muted">
                    <i className="fa-solid fa-circle-check text-success me-2"></i>
                    Login & Logout
                  </li>

                  <li className="mb-2 fw-bold text-muted">
                    <i className="fa-solid fa-circle-check text-success me-2"></i>
                    Secure & Private Access
                  </li>
                </ul>
              </div>

              <div className="col-md-6 text-center" data-aos="fade-up">
                <img
                  src="mob2.svg"
                  alt="App Preview"
                  className="img-fluid w-100"
                  style={{ maxHeight: "600px" }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Package;
