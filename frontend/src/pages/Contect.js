import React, { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

const API_BASE_URL = process.env.REACT_APP_API_URL || "http://localhost:5000";

function Contect() {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const cleanMobile = mobile.replace(/\D/g, "").slice(0, 10);

    if (!name || !cleanMobile || !message) {
      toast.error("Name, Mobile and Message are required");
      return;
    }

    try {
      setLoading(true);

      const response = await axios.post(
        `${API_BASE_URL}/api/contact`,
        {
          name,
          email,
          mobile: cleanMobile,
          message
        }
      );

      if (response.data.success) {
        toast.success("Message sent successfully!");

        // Clear form
        setName("");
        setEmail("");
        setMobile("");
        setMessage("");
      } else {
        toast.error(response.data.message || "Failed to send message");
      }

    } catch (error) {
      toast.error(
        error.response?.data?.message || "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <section className="py-5 poppins-regular" style={{ background: "#f3f3f3" }}>
        <div className="container">

          {/* Contact Info */}
          <div className="row text-start mt-5">
            <div className="col-md-4 mb-3">
              <div className="card p-3 h-100">
                <h5 className="fw-bold">
                  <i className="fa-solid fa-location-dot text-danger"></i> Gujarat
                </h5>
                <p className="text-muted small">
                  101 - The XYZ,
                  <br />
                  Pal, Adajan, Surat, Gujarat - 395009
                </p>
              </div>
            </div>

            <div className="col-md-4 mb-3">
              <div className="card p-3 h-100">
                <h5 className="fw-bold">
                  <i className="fa fa-phone text-success"></i> Call Us:
                </h5>
                <p className="text-muted">8000 816 688</p>
              </div>
            </div>

            <div className="col-md-4 mb-3">
              <div className="card p-3 h-100">
                <h5 className="fw-bold">
                  <i className="fa-solid fa-envelope text-warning"></i> Email Us:
                </h5>
                <p className="text-muted">support@equitypandit.com</p>
              </div>
            </div>
          </div>

        </div>
      </section>

      <section className="py-5">
        <div className="container">

          <div className="row justify-content-center">
            <div className="col-lg-8">

              <div className="card border-0 shadow-lg rounded-4 p-5">

                <h2 className="text-center fw-bold mb-4">
                  We Always Here{" "}
                  <span
                    style={{
                      background: "linear-gradient(90deg,#0182C3,#00A15A)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                    }}
                  >
                    To Help You
                  </span>
                </h2>

                <form onSubmit={handleSubmit}>

                  <div className="row g-3 mb-3">

                    <div className="col-md-4 form-floating mb-4">
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Name*"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                      />
                      <label className="ms-2">Name*</label>
                    </div>

                    <div className="col-md-4 form-floating mb-4">
                      <input
                        type="email"
                        className="form-control"
                        placeholder="Email*"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                      />
                      <label className="ms-2">Email*</label>
                    </div>

                    <div className="col-md-4 form-floating mb-4">
                      <input
                        type="tel"
                        className="form-control"
                        placeholder="Phone*"
                        value={mobile}
                        onChange={(e) =>
                          setMobile(e.target.value.replace(/\D/g, "").slice(0, 10))
                        }
                        required
                      />
                      <label className="ms-2">Phone*</label>
                    </div>

                  </div>

                  <div className="col-md-12 form-floating mb-4">
                    <textarea
                      className="form-control"
                      style={{"height" : 120}}
                      placeholder="Your Messages*"
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      required
                    ></textarea>
                    <label >Your Messages* </label>
                  </div>

                  <div className="text-center">
                    <button
                      type="submit"
                      className="btn px-3 rounded-3 bg-success text-white"
                      disabled={loading}
                    >
                      {loading ? "Sending..." : "Send Message"}
                    </button>
                  </div>

                </form>

              </div>

            </div>
          </div>

        </div>
      </section>
    </>
  );
}

export default Contect;