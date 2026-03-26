import "bootstrap/dist/css/bootstrap.min.css";
import "aos/dist/aos.css";
import AOS from "aos";
import { useEffect, useState } from "react";
import "@fortawesome/fontawesome-free/css/all.min.css";
import axios from "axios";
import Cookies from "js-cookie";
import { useNavigate } from "react-router-dom";

// ✅ Toast Import
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const API_BASE_URL = process.env.REACT_APP_API_URL || "http://localhost:5000";

function SoftwareProducts() {
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [showModal, setShowModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const [customerDetails, setCustomerDetails] = useState({
    prefix: "",
    name: "",
    email: "",
    phone: "",
  });

  const formatPrice = (price) => `₹${Number(price).toLocaleString("en-IN")}`;

  useEffect(() => {
    AOS.init({ duration: 1000, once: true });

    const fetchProducts = async () => {
      try {
        const res = await axios.get(
          `${API_BASE_URL}/api/softwareProductService`,
        );
        if (res.data.success) {
          setProducts(res.data.products);
        } else {
          setError(res.data.message || "Failed to fetch products");
          toast.error(res.data.message || "Failed to fetch products");
        }
      } catch (err) {
        setError("Error fetching products");
        toast.error("Error fetching products");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const productsByCategory = products.reduce((acc, product) => {
    if (!acc[product.category]) acc[product.category] = [];
    acc[product.category].push(product);
    return acc;
  }, {});

  const openModal = (product) => {
    setSelectedProduct(product);
    setShowModal(true);
    document.body.style.overflow = "hidden";
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedProduct(null);
    setCustomerDetails({ prefix: "", name: "", email: "", phone: "" });
    document.body.style.overflow = "auto";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const loadingToast = toast.loading("Saving user details...");

    try {
      const payload = {
        prefix: customerDetails.prefix,
        fullName: customerDetails.name,
        email: customerDetails.email,
        phone: customerDetails.phone,
      };

      const res = await axios.post(`${API_BASE_URL}/api/userDetails`, payload);

      if (res.data.success) {
        toast.update(loadingToast, {
          render: "User details saved successfully!",
          type: "success",
          isLoading: false,
          autoClose: 3000,
        });

        // ✅ SAVE PHONE
        Cookies.set("phone", customerDetails.phone);

        // ✅ FIXED USER OBJECT
        navigate("/checkoutuser", {
          state: {
            product: selectedProduct,
            user: {
              fullName: customerDetails.name,
              email: customerDetails.email,
              phone: customerDetails.phone,
            },
          },
        });

        closeModal();
      } else {
        toast.update(loadingToast, {
          render: res.data.message || "Error",
          type: "error",
          isLoading: false,
        });
      }
    } catch (error) {
      toast.update(loadingToast, {
        render: "Failed to save user",
        type: "error",
        isLoading: false,
      });
    }
  };

  return (
    <section className="py-5" style={{ background: "#F0F6FF" }}>
      {/* ✅ Toast Container */}
      <ToastContainer
        position="top-right"
        autoClose={3000}
        newestOnTop
        closeOnClick
        pauseOnHover
      />

      <div className="container">
         
{/* Heading */}
          <div className="row">
            <div className="col-md-12">
              <div className="fw-semibold card border-0 shadow-sm py-2 px-4 rounded-5 d-inline-block mb-3">
                <i className="fa-solid fa-building-columns me-2"></i>
                Platform for Every Sector
              </div>

              <h1 className="fw-semibold mt-3">
                Empowering Businesses Across Multiple Industries
              </h1>

              <p className="mb-0 mt-1 text-muted">
                Our dashboard is designed for partners in various sectors,
                helping them manage leads, partnerships, and insights
                seamlessly.
              </p>
            </div>
          </div>
        {loading ? (
          <div className="text-center">Loading...</div>
        ) : error ? (
          <div className="text-center text-danger">{error}</div>
        ) : (
          Object.keys(productsByCategory).map((category) => (
            <div key={category} className="mb-4 mt-3">
              <h4 className="text-primary mb-3">{category}</h4>

              <div className="row">
                {productsByCategory[category].map((product) => (
                  <div key={product.id} className="col-md-4 mb-3">
                    <div className="card h-100 shadow-sm border-0">
                      <div className="card-body d-flex flex-column">
                        <h5 className="card-title mb-3 text-center">
                          {product.name}
                        </h5>

                        <img
                          src={product.imgurl || "/placeholder-image.png"}
                          alt={product.name}
                          className="card-img-top mb-3"
                          style={{ height: "180px" }}
                        />

                        <p className="card-text text-muted small flex-grow-1">
                          {product.description}
                        </p>

                        <div className="d-flex align-items-center justify-content-between mt-2">
                          <h5 className="fw-bold text-primary mb-0">
                            {formatPrice(product.price)}
                          </h5>
                          <span
                            className={`badge ${
                              product.status
                                ? "bg-warning text-dark"
                                : "bg-secondary"
                            }`}
                          >
                            {product.status || "N/A"}
                          </span>
                        </div>

                        <button
                          className="btn btn-dark mt-3"
                          onClick={() => openModal(product)}
                        >
                          Buy Now
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))
        )}
      </div>

      {/* MODAL */}
      {showModal && (
        <>
          <div
            className="position-fixed top-0 start-0 w-100 h-100 bg-dark bg-opacity-50"
            style={{ zIndex: 1040 }}
            onClick={closeModal}
          ></div>

          <div
            className="position-fixed top-50 start-50 translate-middle w-100 px-3"
            style={{ zIndex: 1050, maxWidth: "500px" }}
          >
            <div className="bg-white rounded-4 shadow">
              <div className="d-flex justify-content-between align-items-center border-bottom p-3">
                <h5 className="mb-0 fw-semibold">
                  <i className="fas fa-shopping-cart text-primary me-2"></i>
                  Checkout User
                </h5>
                <button className="btn btn-sm btn-light" onClick={closeModal}>
                  <i className="fas fa-times"></i>
                </button>
              </div>

              <div className="px-3 py-2 bg-light border-bottom">
                <div className="fw-medium">{selectedProduct?.name}</div>
                <small className="text-muted">
                  {formatPrice(selectedProduct?.price)}
                </small>
              </div>

              <form onSubmit={handleSubmit} className="p-3">
                <div className="mb-3">
                  <label className="form-label fw-semibold">Prefix</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Enter Prefix*"
                    value={customerDetails.prefix}
                    onChange={(e) =>
                      setCustomerDetails({
                        ...customerDetails,
                        prefix: e.target.value,
                      })
                    }
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold">Full Name</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Enter Name*"
                    value={customerDetails.name}
                    onChange={(e) =>
                      setCustomerDetails({
                        ...customerDetails,
                        name: e.target.value,
                      })
                    }
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold">Email</label>
                  <input
                    type="email"
                    className="form-control"
                    placeholder="Enter Email*"
                    value={customerDetails.email}
                    onChange={(e) =>
                      setCustomerDetails({
                        ...customerDetails,
                        email: e.target.value,
                      })
                    }
                    required
                  />
                </div>

                <div className="mb-4">
                  <label className="form-label fw-semibold">Phone</label>
                  <input
                    type="tel"
                    className="form-control"
                    placeholder="Enter Phone*"
                    value={customerDetails.phone}
                    onChange={(e) =>
                      setCustomerDetails({
                        ...customerDetails,
                        phone: e.target.value,
                      })
                    }
                    required
                  />
                </div>

                <div className="d-flex justify-content-end gap-2">
                  <button
                    type="button"
                    className="btn btn-outline-secondary"
                    onClick={closeModal}
                  >
                    Cancel
                  </button>

                  <button type="submit" className="btn btn-primary">
                    Confirm
                  </button>
                </div>
              </form>
            </div>
          </div>
        </>
      )}
    </section>
  );
}

export default SoftwareProducts;
