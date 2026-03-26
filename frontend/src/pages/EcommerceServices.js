import React from "react";

function EcommerceServices() {
  const categories = [
    {
      name: "Grocery",
      icon: "fa-basket-shopping",
      color: "text-success",
      desc: "Sell fresh groceries, packaged food, vegetables, fruits and daily essentials with real-time inventory and fast delivery options.",
    },
    {
      name: "Shoes",
      icon: "fa-shoe-prints",
      color: "text-dark",
      desc: "Manage footwear collections including sports shoes, casual shoes, sandals and branded footwear with size and stock control.",
    },
    {
      name: "Clothing",
      icon: "fa-shirt",
      color: "text-primary",
      desc: "Sell fashion products like men's wear, women's wear, kids clothing and seasonal collections with variant support.",
    },
    {
      name: "Electronics",
      icon: "fa-mobile-screen",
      color: "text-info",
      desc: "List electronic items like smartphones, laptops, accessories and gadgets with warranty and specification details.",
    },
    {
      name: "Beauty",
      icon: "fa-spa",
      color: "text-danger",
      desc: "Sell beauty and personal care products including cosmetics, skincare, haircare and wellness products.",
    },
    {
      name: "Home & Kitchen",
      icon: "fa-house",
      color: "text-warning",
      desc: "Offer home appliances, kitchen tools, decor items and household essentials in your online marketplace.",
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="py-5 poppins-regular">
        <div className="container">
          <div className="fw-semibold card border-0 shadow-sm py-2 px-4 rounded-5 d-inline-block mb-3">
            <i className="fa-solid fa-cart-shopping me-2"></i>
            E-Commerce Platform
          </div>

          <h1 className="fw-semibold mt-3">
            Sell Anything Online with One Powerful Platform
          </h1>

          <p className="text-muted mt-3">
            Our e-commerce platform helps businesses create their own online
            marketplace and sell products across multiple categories. From
            grocery stores to electronics retailers, you can manage your entire
            online business from one easy-to-use dashboard.
          </p>

          <p className="text-muted">
            Manage products, track orders, monitor sales performance and grow
            your online store with powerful tools designed for modern
            businesses.
          </p>
        </div>
      </section>

      {/* Categories */}
      <section className="pb-5 poppins-regular">
        <div className="container">
          <h3 className="fw-semibold mb-3">Supported Product Categories</h3>

          <p className="text-muted mb-4">
            Our platform supports multiple product categories so you can run a
            multi-product online store or marketplace without technical
            limitations.
          </p>

          <div className="row g-3">
            {categories.map((cat, index) => (
              <div className="col-md-4" key={index}>
                <div className="card p-4 border-0 shadow-sm h-100">
                  <i
                    className={`fa-solid ${cat.icon} ${cat.color} fa-2x mb-3`}
                  ></i>

                  <h5 className="fw-semibold">{cat.name}</h5>

                  <p className="small text-muted mb-0">{cat.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Platform Features */}
      <section className="py-5 bg-light poppins-regular">
        <div className="container">
          <h3 className="fw-semibold mb-3">Platform Features</h3>

          <p className="text-muted mb-4">
            Our e-commerce system provides all the essential tools required to
            run and scale an online business efficiently.
          </p>

          <div className="row g-3">
            <div className="col-md-4">
              <div className="card p-4 border-0 shadow-sm h-100">
                <i className="fa-solid fa-box text-primary fa-2x mb-3"></i>
                <h5 className="fw-semibold">Product Management</h5>
                <p className="small text-muted mb-0">
                  Easily add, edit and organize thousands of products with
                  images, pricing, stock availability, product variations and
                  categories.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card p-4 border-0 shadow-sm h-100">
                <i className="fa-solid fa-truck text-success fa-2x mb-3"></i>
                <h5 className="fw-semibold">Order Management</h5>
                <p className="small text-muted mb-0">
                  Track orders from purchase to delivery. Manage shipping,
                  returns, cancellations and customer notifications from a
                  single dashboard.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card p-4 border-0 shadow-sm h-100">
                <i className="fa-solid fa-chart-line text-info fa-2x mb-3"></i>
                <h5 className="fw-semibold">Sales Analytics</h5>
                <p className="small text-muted mb-0">
                  Analyze sales performance with detailed reports including
                  revenue trends, popular products, customer activity and
                  growth insights.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card p-4 border-0 shadow-sm h-100">
                <i className="fa-solid fa-credit-card text-warning fa-2x mb-3"></i>
                <h5 className="fw-semibold">Secure Payments</h5>
                <p className="small text-muted mb-0">
                  Accept payments through multiple methods including credit
                  cards, UPI, wallets and net banking with secure payment
                  gateways.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card p-4 border-0 shadow-sm h-100">
                <i className="fa-solid fa-users text-danger fa-2x mb-3"></i>
                <h5 className="fw-semibold">Customer Management</h5>
                <p className="small text-muted mb-0">
                  Manage customer accounts, order history, preferences and
                  engagement to improve customer experience and loyalty.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card p-4 border-0 shadow-sm h-100">
                <i className="fa-solid fa-globe text-secondary fa-2x mb-3"></i>
                <h5 className="fw-semibold">Multi-Device Access</h5>
                <p className="small text-muted mb-0">
                  Your online store works seamlessly on mobile, tablet and
                  desktop so customers can shop anytime, anywhere.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default EcommerceServices;