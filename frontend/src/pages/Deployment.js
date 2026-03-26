import React, { useEffect, useState } from "react";
import axios from "axios";
import dayjs from "dayjs";

const API_BASE_URL =
  process.env.REACT_APP_API_URL || "http://localhost:5000";

function Deployment() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deployments, setDeployments] = useState([]);

  // Get cookie helper
  const getCookie = (name) => {
    const match = document.cookie.match(
      new RegExp("(^| )" + name + "=([^;]+)")
    );
    return match ? match[2] : null;
  };

  useEffect(() => {
    const fetchData = async () => {
      const phone = getCookie("phone");

      if (!phone) {
        setError("Phone number not found. Please login again.");
        setLoading(false);
        return;
      }

      try {
        const deploymentResp = await axios.get(
          `${API_BASE_URL}/api/deployment/${encodeURIComponent(phone)}`
        );

        if (deploymentResp.data.success) {
          setDeployments(deploymentResp.data.data);
        } else {
          setDeployments([]);
        }
      } catch (err) {
        console.error(err);
        setError(
          err.response?.data?.message || "Failed to fetch data from server"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Loading UI
  if (loading) {
    return (
      <div className="container py-5 text-center">
        <div className="spinner-border text-success"></div>
        <p className="mt-3 text-muted">Loading deployment info...</p>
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
      <h4 className="fw-bold mb-4"><i className="fa-solid fa-boxes-stacked me-2 text-primary"></i> My Deployment</h4>

      <div className="border-start border-5 border-info  rounded-3 shadow-sm">
       
          {deployments.length === 0 ? (
            <p className="text-muted">
              No deployments found for this account.
            </p>
          ) : (
            deployments.map((dep, index) => {
              const now = dayjs();
              const startDate = dep.depStartDate
                ? dayjs(dep.depStartDate)
                : null;
              const endDate = dep.depEndDate
                ? dayjs(dep.depEndDate)
                : null;

              const remainingDays =
                endDate && now.isBefore(endDate)
                  ? endDate.diff(now, "day")
                  : 0;

              return (
                <div
                  key={index}
                  className=" p-4 mb-4 rounded-3"
                >
                  <div className="row g-3">

                    {/* Deployment Name */}
                    <div className="col-md-4 d-flex align-items-start gap-2">
                      <i className="fa-solid fa-layer-group text-primary mt-1"></i>
                      <div>
                        <small className="text-muted">
                          Deployment Name
                        </small>
                        <div className="fw-semibold">
                          {dep.deploymentName || "N/A"}
                        </div>
                      </div>
                    </div>

                    {/* Start Date */}
                    <div className="col-md-4 d-flex align-items-start gap-2">
                      <i className="fa-solid fa-calendar-check text-warning mt-1"></i>
                      <div>
                        <small className="text-muted">Start Date</small>
                        <div>
                          {startDate
                            ? startDate.format("DD MMM YYYY, hh:mm A")
                            : "-"}
                        </div>
                      </div>
                    </div>

                    {/* End Date */}
                    <div className="col-md-4 d-flex align-items-start gap-2">
                      <i className="fa-solid fa-calendar-xmark text-danger mt-1"></i>
                      <div>
                        <small className="text-muted">End Date</small>
                        <div>
                          {endDate
                            ? endDate.format("DD MMM YYYY, hh:mm A")
                            : "Ongoing"}
                        </div>
                      </div>
                    </div>

                    {/* Remaining Days */}
                    <div className="col-md-4 d-flex align-items-start gap-2">
                      <i className="fa-solid fa-hourglass-half text-success mt-1"></i>
                      <div>
                        <small className="text-muted">
                          Days Remaining
                        </small>
                        <div>
                          {remainingDays > 0
                            ? `${remainingDays} days`
                            : "Completed"}
                        </div>
                      </div>
                    </div>

                  </div>
                </div>
              );
            })
          )}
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

export default Deployment;