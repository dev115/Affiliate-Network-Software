import React from "react";

function AffiliateServices() {
  const industries = [
    {
      name: "E-commerce",
      icon: "fa-cart-shopping",
      color: "text-primary",
      desc: "Online stores use affiliate partners to promote products and earn commissions for each sale generated through their referral links.",
    },
    {
      name: "Finance",
      icon: "fa-coins",
      color: "text-warning",
      desc: "Banks, fintech apps, and loan providers reward affiliates for bringing qualified leads and new customers.",
    },
    {
      name: "SaaS Platforms",
      icon: "fa-cloud",
      color: "text-info",
      desc: "Software companies grow their user base by paying affiliates for new signups and subscriptions.",
    },
    {
      name: "Education",
      icon: "fa-graduation-cap",
      color: "text-success",
      desc: "Online courses and learning platforms partner with affiliates to promote programs and increase enrollments.",
    },
    {
      name: "Travel",
      icon: "fa-plane",
      color: "text-danger",
      desc: "Travel agencies, airlines, and booking platforms use affiliates to promote vacation deals and travel packages.",
    },
    {
      name: "Mobile Apps",
      icon: "fa-mobile-screen",
      color: "text-dark",
      desc: "App developers collaborate with influencers and affiliates to drive installs and user engagement.",
    },
  ];

  const features = [
    {
      icon: "fa-bullseye",
      color: "text-primary",
      title: "Campaign Tracking",
      desc: "Track clicks, leads, and conversions in real time so you always know which campaigns and affiliates perform best.",
    },
    {
      icon: "fa-users",
      color: "text-success",
      title: "Affiliate Management",
      desc: "Add, approve, and manage affiliates easily. Provide them with unique referral links and marketing materials.",
    },
    {
      icon: "fa-chart-line",
      color: "text-info",
      title: "Performance Analytics",
      desc: "Detailed reports help you understand campaign performance and optimize marketing strategies.",
    },
    {
      icon: "fa-link",
      color: "text-warning",
      title: "Custom Referral Links",
      desc: "Generate unique referral links for each affiliate to track their traffic and conversions accurately.",
    },
    {
      icon: "fa-wallet",
      color: "text-danger",
      title: "Commission Management",
      desc: "Automatically calculate and manage commissions based on sales, leads, or custom rules.",
    },
    {
      icon: "fa-shield-halved",
      color: "text-secondary",
      title: "Fraud Protection",
      desc: "Detect suspicious activities and prevent fake clicks or fraudulent conversions.",
    },
  ];

  return (
    <>
      {/* Hero */}
      <section className="py-5 poppins-regular">
        <div className="container">
          <div className="fw-semibold card border-0 shadow-sm py-2 px-4 rounded-5 d-inline-block mb-3">
            <i className="fa-solid fa-network-wired me-2"></i>
            Affiliate Marketing Platform
          </div>

          <h1 className="fw-semibold mt-3">
            Grow Your Business with Affiliate Marketing
          </h1>

          <p className="text-muted col-md-8">
            Our affiliate platform helps businesses expand their reach by
            partnering with affiliates, influencers, and marketers. Track
            referrals, manage commissions, and analyze campaign performance
            from a single easy-to-use dashboard.
          </p>
        </div>
      </section>

      {/* Industries */}
      <section className="pb-5 poppins-regular">
        <div className="container">
          <h3 className="fw-semibold mb-4">
            Industries Using Affiliate Marketing
          </h3>

          <p className="text-muted mb-4 col-md-8">
            Affiliate marketing is widely used across industries to generate
            leads, increase brand awareness, and boost sales through trusted
            partners.
          </p>

          <div className="row g-3">
            {industries.map((item, index) => (
              <div className="col-md-4" key={index}>
                <div className="card p-4 border-0 shadow-sm h-100">
                  <i
                    className={`fa-solid ${item.icon} ${item.color} fa-2x mb-3`}
                  ></i>

                  <h5 className="fw-semibold">{item.name}</h5>

                  <p className="small text-muted mb-0">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Platform Features */}
      <section className="py-5 bg-light poppins-regular">
        <div className="container">
          <h3 className="fw-semibold mb-4">Platform Features</h3>

          <div className="row g-3">
            {features.map((feature, index) => (
              <div className="col-md-4" key={index}>
                <div className="card p-4 border-0 shadow-sm h-100">
                  <i
                    className={`fa-solid ${feature.icon} ${feature.color} fa-2x mb-3`}
                  ></i>
                  <h5 className="fw-semibold">{feature.title}</h5>
                  <p className="small text-muted mb-0">{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default AffiliateServices;