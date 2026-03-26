import React, { useEffect, useState } from "react";
import { useLocation, Link, useNavigate } from "react-router-dom";
import PaymentFormUser from "../components/PaymentFormuser";

function CheckoutUser() {
  const location = useLocation();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [user, setUser] = useState(null);
  const [employeeId, setEmployeeId] = useState(null); // ✅ FIX added

  useEffect(() => {
    if (location.state?.product && location.state?.user) {
      setProduct(location.state.product);
      setUser(location.state.user);
      localStorage.setItem("checkoutData", JSON.stringify(location.state));
    } else {
      const saved = JSON.parse(localStorage.getItem("checkoutData"));
      if (saved) {
        setProduct(saved.product);
        setUser(saved.user);
      } else {
        navigate("/");
      }
    }
  }, [location, navigate]);

  if (!product || !user) {
    return (
      <div className="text-center py-5">
        Loading checkout...
      </div>
    );
  }

  return (
    <section className="py-5 poppins-regular">
      <div className="container">

        {/* LOGO */}
        <div className="row text-center justify-content-center">
          <div className="col-md-4">
            <Link className="nav-link p-0" to="/">
              <img
                src="/JD.svg"
                className="img-fluid"
                alt="logo"
                onClick={() => navigate("/")}
              />
            </Link>
          </div>
        </div>

        {/* CARD */}
        <div className="row mt-3 justify-content-center">
          <div className="col-md-4">
            <div className="card shadow-sm border-0 h-100">

              {/* HEADER (Same style as Checkout) */}
              <div className="text-center p-3 bg-success bg-opacity-10">
                <h5 className="fw-semibold mb-3">
                  Your product is{" "}
                  <span className="text-danger">{product.name}</span>
                </h5>

                {/* Optional same image */}
                <img
                  src="/Aggressive.png"
                  alt="product"
                  className="img-fluid"
                  style={{ maxWidth: "250px" }}
                />

                <p className="mt-2 text-success small mb-0">
                  {product.name} is selected for you.
                </p>
              </div>

              {/* BODY */}
              <div className="p-3">

                {/* PERSONAL DETAILS */}
                <h6 className="fw-semibold mb-3">Personal details</h6>

                <div className="d-flex justify-content-between mb-2">
                  <span className="text-muted">Name</span>
                  <span>{user.fullName || user.name}</span>
                </div>

                <div className="d-flex justify-content-between mb-2">
                  <span className="text-muted">Email</span>
                  <span>{user.email}</span>
                </div>

                <div className="d-flex justify-content-between mb-3">
                  <span className="text-muted">Mobile</span>
                  <span>{user.phone}</span>
                </div>

                <hr />

                {/* PRODUCT PRICE */}
                <div className="d-flex justify-content-between mt-3">
                  <span>{product.name}</span>
                  <span>₹{product.price}</span>
                </div>

                <hr />

                <div className="d-flex justify-content-between fw-semibold">
                  <span>Total</span>
                  <span>₹{product.price}</span>
                </div>

                {/* EMPLOYEE SELECT */}
                {product.employees && product.employees.length > 0 && (
                  <div className="mt-3">
                    <label className="form-label">Select Employee</label>
                    <select
                      className="form-select"
                      value={employeeId || ""}
                      onChange={(e) => setEmployeeId(Number(e.target.value))}
                    >
                      {product.employees.map((emp) => (
                        <option key={emp.id} value={emp.id}>
                          {emp.name}
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                {/* PAYMENT */}
                <PaymentFormUser
                  price={Number(product.price)}
                  serviceId={product.id}
                  phone={user.phone}
                  employeeId={employeeId} // optional if needed
                />

                <p className="text-center small text-muted mt-2">
                  Secure Checkout Process
                </p>

              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

export default CheckoutUser;


