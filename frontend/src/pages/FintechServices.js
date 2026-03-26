import React from "react";

function FintechServices() {
  const fintechCategories = [
    {
      name: "Trading Platforms",
      icon: "fa-chart-line",
      color: "text-primary",
      desc: "Launch professional trading platforms for stocks, forex, or derivatives with real-time charts, order management, and portfolio tracking.",
    },
    {
      name: "Payment Gateways",
      icon: "fa-credit-card",
      color: "text-success",
      desc: "Accept secure online payments with integrated payment gateways supporting cards, UPI, wallets, and global payment methods.",
    },
    {
      name: "Crypto Exchanges",
      icon: "fa-bitcoin-sign",
      color: "text-warning",
      desc: "Build cryptocurrency trading platforms with wallet management, liquidity systems, and advanced security protocols.",
    },
    {
      name: "Investment Platforms",
      icon: "fa-coins",
      color: "text-info",
      desc: "Offer digital investment services including mutual funds, robo-advisors, and automated portfolio management tools.",
    },
    {
      name: "Lending Platforms",
      icon: "fa-hand-holding-dollar",
      color: "text-danger",
      desc: "Create peer-to-peer lending or digital loan platforms with borrower verification, credit scoring, and repayment tracking.",
    },
    {
      name: "Digital Banking",
      icon: "fa-building-columns",
      color: "text-dark",
      desc: "Provide digital banking services including account management, transfers, statements, and financial insights.",
    },
  ];

  return (
    <>
      {/* Hero */}
      <section className="py-5 poppins-regular">
        <div className="container">

          <div className="fw-semibold card border-0 shadow-sm py-2 px-4 rounded-5 d-inline-block mb-3">
            <i className="fa-solid fa-chart-simple me-2"></i>
            Fintech Platform
          </div>

          <h1 className="fw-semibold mt-3">
            Advanced Technology for Modern Financial Platforms
          </h1>

          <p className="text-muted">
            Our fintech technology enables businesses to launch and manage
            financial services such as trading platforms, digital banking,
            payment gateways, lending systems, and cryptocurrency exchanges.
            Everything is controlled through a centralized dashboard designed
            for performance, security, and scalability.
          </p>

        </div>
      </section>

      {/* Fintech Categories */}
      <section className="pb-5 poppins-regular">
        <div className="container">

          <h3 className="fw-semibold mb-4">
            Fintech Solutions We Support
          </h3>

          <div className="row g-3">
            {fintechCategories.map((item, index) => (
              <div className="col-md-4" key={index}>
                <div className="card p-4 border-0 shadow-sm h-100">

                  <i
                    className={`fa-solid ${item.icon} ${item.color} fa-2x mb-3`}
                  ></i>

                  <h5 className="fw-semibold">{item.name}</h5>

                  <p className="small text-muted mb-0">
                    {item.desc}
                  </p>

                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Platform Features */}
      <section className="py-5 bg-light poppins-regular">
        <div className="container">

          <h3 className="fw-semibold mb-4">
            Powerful Platform Features
          </h3>

          <div className="row g-3">

            <div className="col-md-4">
              <div className="card p-4 border-0 shadow-sm h-100">
                <i className="fa-solid fa-user-plus text-primary fa-2x mb-3"></i>
                <h5 className="fw-semibold">Client Onboarding</h5>
                <p className="small text-muted">
                  Easily register and verify new users with digital KYC,
                  document uploads, and identity verification systems.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card p-4 border-0 shadow-sm h-100">
                <i className="fa-solid fa-money-bill-transfer text-success fa-2x mb-3"></i>
                <h5 className="fw-semibold">Transaction Management</h5>
                <p className="small text-muted">
                  Track deposits, withdrawals, transfers, and trading
                  transactions in real time with automated logs and alerts.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card p-4 border-0 shadow-sm h-100">
                <i className="fa-solid fa-chart-pie text-info fa-2x mb-3"></i>
                <h5 className="fw-semibold">Advanced Analytics</h5>
                <p className="small text-muted">
                  Monitor platform performance, trading activity, user growth,
                  and revenue insights using powerful analytics dashboards.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}

export default FintechServices;