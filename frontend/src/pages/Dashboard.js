import { useNavigate } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import React from "react";
import AOS from "aos";
import "aos/dist/aos.css";

function Dashboard() {
  const navigate = useNavigate();
  const section2Ref = useRef(null);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const scrollToSection2 = () => {
    if (section2Ref.current) {
      const elementTop = section2Ref.current.offsetTop;
      const offset = 40;

      window.scrollTo({
        top: elementTop - offset,
        behavior: "smooth",
      });
    }
  };

  //  AOS
  useEffect(() => {
    AOS.init({
      duration: 1000,
      easing: "ease-in-out",
      once: true,
      mirror: false,
    });
  }, []);
  return (
    <>
      {/*Section 1*/}
      <section
        className="py-5 poppins-regular"
        data-aos="fade-up"
        style={{
          backgroundImage: isMobile
            ? "none"
            : "linear-gradient(to right, white 40%, rgba(255,255,255,0) 60%), url('/bg.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "right top",
          backgroundRepeat: "no-repeat",
          minHeight: isMobile ? "" : "92vh",
        }}
      >
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-6">
              {/* Trusted Badge */}
              <div className="card border-0 shadow-sm rounded-4 mb-4 d-inline-block">
                <div className="card-body py-2 px-4 d-flex align-items-center">
                  <img
                    src="Star 1.svg"
                    alt="Magic Icon"
                    style={{
                      width: "22px",
                      height: "18px",
                      marginRight: "12px",
                    }}
                  />
                  <span className="fw-medium text-dark">
                    Trusted by 50,000+ Clients
                  </span>
                </div>
              </div>

              {/* Heading */}
              <h1 className="display-4 fw-semibold mt-4">
                Choose the Perfect Platform for{" "}
                <span className="text-info">Your</span> <br />
                <span
                  style={{
                    background:
                      "linear-gradient(135deg, #0068EF 0%, #00A15A 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  Needs
                </span>
              </h1>

              {/* Description */}
              <p className="fs-5 mt-3 text-muted">
                Whether you prefer the cloud, the control of an on-premise
                system, or a flexible hybrid approach, our platform delivers a
                secure, scalable, and easy-to-deploy solution for your business.
              </p>

              {/* Button */}
              <div className="d-flex gap-3 mt-4">
                <button
                  className="btn btn-dark px-3"
                  onClick={scrollToSection2}
                >
                  Explore Plans
                </button>

                <button
                  className="btn btn-dark px-3"
                  onClick={() => navigate("/Services")}
                >
                  Explore Services
                </button>
              </div>

              {/* Mobile Image */}
              {isMobile && (
                <div className="mt-4 text-center">
                  <img
                    src="/bg.jpg"
                    alt="dashboard"
                    className="img-fluid rounded-3"
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/*section 2*/}
      <section
        className="py-5 poppins-regular"
        data-aos="fade-up"
        style={{ background: "#F0F6FF" }}
      >
        <div className="container">
          {/* Section Heading */}
          <div className="row">
            <div className="col-md-12">
              <div className="fw-semibold card border-0 shadow-sm py-2 px-4 rounded-5 d-inline-block mb-3">
                <i className="fa-solid fa-layer-group me-2"></i>
                Platform Advantages
              </div>

              <h1 className="fw-semibold mt-3">
                Flexible, Secure, and Scalable Solutions for Your Business
              </h1>
              <p className="mb-5 mt-1 text-muted">
                Choose the deployment model that fits your business - Cloud
                SaaS, Local Platform, or Hybrid - while ensuring performance,
                security, and growth.
              </p>
            </div>
          </div>
          <div className="row text-start">
            {/* Item 1 */}
            <div className="col-md-4 mb-4 d-flex">
              <div className="card p-3 border-0 shadow-sm border-top border-4 border-primary h-100">
                <div className="d-flex gap-3">
                  <i className="fa-solid fa-cloud text-primary fa-2x"></i>
                  <div>
                    <h4 className="fw-bold">Flexible Deployment</h4>
                    <p className="mb-0">
                      Choose between cloud, hybrid, or self-hosted deployment
                      models designed to fit different business infrastructure
                      and scalability needs.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Item 2 */}
            <div className="col-md-4 mb-4 d-flex">
              <div className="card p-3 border-0 shadow-sm border-top border-4 border-danger h-100">
                <div className="d-flex gap-3">
                  <i className="fa-solid fa-shield-halved text-danger fa-2x"></i>
                  <div>
                    <h4 className="fw-bold">Secure Infrastructure</h4>
                    <p className="mb-0">
                      Our platform supports secure cloud environments and
                      on-premise deployments, ensuring businesses maintain full
                      control over data protection and system security.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Item 3 */}
            <div className="col-md-4 mb-4 d-flex">
              <div className="card p-3 border-0 shadow-sm border-top border-4 border-info h-100">
                <div className="d-flex gap-3">
                  <i className="fa-solid fa-chart-line text-info fa-2x"></i>
                  <div>
                    <h4 className="fw-bold">Scalable Performance</h4>
                    <p className="mb-0">
                      Built to support growing businesses, the platform delivers
                      reliable performance with flexible architecture that
                      adapts to evolving operational requirements.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/*section 3*/}
      <section
        ref={section2Ref}
        className="py-5 poppins-regular"
        data-aos="fade-up"
        style={{
          background: "linear-gradient(90deg, #0182C3, #00A15A)",
        }}
      >
        <div className="container">
          {/* Title */}
          <div className=" mb-5">
            <h1 className="fw-bold text-light">
              Personalized Solutions For All Your Business Success
            </h1>
          </div>

          <div className="row  g-4">
            {/* Card 1 */}
            <div className="col-md-5">
              <div className="card border-0 rounded-3 p-3 h-100">
                {/* Icon + Title Row */}
                <div className="d-flex align-items-center mb-3">
                  <div
                    className="bg-success bg-opacity-10 d-flex align-items-center justify-content-center rounded-3 me-3"
                    style={{ width: "60px", height: "60px" }}
                  >
                    <i className="fa-solid fa-chart-line text-success fs-4"></i>
                  </div>

                  <h4 className="fw-bold mb-0">Cloud & Hybrid Deployment</h4>
                </div>

                <hr />

                <p className="text-muted">
                  A flexible cloud-powered deployment model that enables
                  businesses to launch quickly while maintaining scalability and
                  performance. The platform combines fully managed cloud
                  infrastructure with hybrid capabilities, allowing
                  organizations to integrate on-premise systems when needed.
                </p>

                <div className="mt-auto">
                  <button
                    className="btn btn-dark rounded-3"
                    onClick={() => navigate("/package")}
                  >
                    View Details →
                  </button>
                </div>
              </div>
            </div>

            {/* Card 2 */}
            <div className="col-md-5">
              <div className="card border-0 rounded-3 p-3 h-100">
                {/* Icon + Title Row */}
                <div className="d-flex align-items-center mb-3">
                  <div
                    className="bg-success bg-opacity-10 d-flex align-items-center justify-content-center rounded-3 me-3"
                    style={{ width: "60px", height: "60px" }}
                  >
                    <i className="fa-solid fa-building-columns text-success fs-4"></i>
                  </div>

                  <h4 className="fw-bold mb-0">
                    Local Infrastructure Platform
                  </h4>
                </div>

                <hr />

                <p className="text-muted">
                  A self-hosted deployment solution that allows businesses to
                  run the platform on their own infrastructure. This model
                  provides complete control over data security, internal
                  integrations, and system management while supporting
                  enterprise-grade reliability.
                </p>

                <div className="mt-auto">
                  <button
                    className="btn btn-dark rounded-3"
                    onClick={() => navigate("/package")}
                  >
                    View Details →
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/*section 4*/}
      <section
        className="py-5 poppins-regular"
        data-aos="fade-up"
        style={{ backgroundColor: "#F0F6FF" }}
      >
        <div className="container">
          {/* Header */}
          <div className="row mb-4 text-start">
            <div className="col-12 mb-3">
              <div
                className="card border-0 bg-light shadow-sm rounded-4 text-center "
                style={{ maxWidth: "180px" }}
              >
                <div className="card-body p-2 fw-semibold">
                  <i className="fa-solid fa-award"></i> Why Choose Us
                </div>
              </div>
            </div>
            <div className="col-12">
              <h2 className="mb-3 fw-bold">
                Platform Features That Set Us Apart
              </h2>
              <p className="text-muted mb-0">
                Experience the difference with our cutting-edge tools and expert
                guidance
              </p>
            </div>
          </div>

          {/* Cards */}
          <div className="row g-4">
            {/* Trusted & Secure */}
            <div className="col-lg-4 col-md-6">
              <div className="card border-0 rounded-4 p-4 h-100">
                <i className="fa-regular fa-handshake fa-2x mb-3 text-primary "></i>
                <h6 className="fw-semibold mb-2">Trusted & Secure</h6>
                <small className="text-muted">
                  Verified B2B Marketplace connecting genuine brokers, IBs,
                  affiliates, fintech companies, and agencies in a fully secure
                  ecosystem.
                </small>
              </div>
            </div>

            {/* Expert Team */}
            <div className="col-lg-4 col-md-6">
              <div className="card border-0 rounded-4 p-4 h-100">
                <i className="fa-solid fa-award fa-2x mb-3 text-danger"></i>
                <h6 className="fw-semibold mb-2">Expert Team</h6>
                <small className="text-muted">
                  Seasoned brokerage professionals with deep industry experience
                  who help you launch partnerships, manage campaigns, and scale
                  globally.
                </small>
              </div>
            </div>

            {/* Data-Driven Insights */}
            <div className="col-lg-4 col-md-6">
              <div className="card border-0 rounded-4 p-4 h-100">
                <i className="fa-solid fa-chart-line fa-2x mb-3 text-success "></i>
                <h6 className="fw-semibold mb-2">Data-Driven Insights</h6>
                <small className="text-muted">
                  Advanced geo-targeted lead generation delivering high-quality,
                  conversion-ready trader leads, verified contacts, demo
                  registrations & FTD clients.
                </small>
              </div>
            </div>

            {/* Proven Results */}
            <div className="col-lg-4 col-md-6">
              <div className="card border-0 rounded-4 p-4 h-100">
                <i className="fa-solid fa-trophy fa-2x mb-3 text-warning  "></i>
                <h6 className="fw-semibold mb-2">Proven Results</h6>
                <small className="text-muted">
                  Consistent success with verified affiliate partnerships,
                  multi-country distribution networks, and measurable growth for
                  hundreds of brokers and fintech partners.
                </small>
              </div>
            </div>

            {/* Real-Time Updates */}
            <div className="col-lg-4 col-md-6">
              <div className="card border-0 rounded-4 p-4 h-100">
                <i className="fa-solid fa-bolt fa-2x mb-3 text-info "></i>
                <h6 className="fw-semibold mb-2">Real-Time Updates</h6>
                <small className="text-muted">
                  Instant alerts and live dashboard for new leads, partnership
                  opportunities, broker comparison updates, and market-ready
                  campaigns.
                </small>
              </div>
            </div>

            {/* Personalized Strategy */}
            <div className="col-lg-4 col-md-6">
              <div className="card border-0 rounded-4 p-4 h-100">
                <i
                  className="fa-solid fa-user-gear fa-2x mb-3 "
                  style={{ color: "purple" }}
                ></i>
                <h6 className="fw-semibold mb-2">Personalized Strategy</h6>
                <small className="text-muted">
                  Independent Broker Comparison Service + tailored B2B solutions
                  designed around your specific goals spreads, commissions,
                  deposits, support quality, and user reviews.
                </small>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5 */}

      <section className="py-5 poppins-regular" data-aos="fade-up">
        <div className="container">
          {/* Header */}
          <div className="text-start mb-5">
            <div
              className="card border-0  shadow-sm rounded-pill mb-3"
              style={{ maxWidth: "200px" }}
            >
              <div className="card-body p-2 fw-semibold text-center">
                <i className="fa-solid fa-spinner"></i> Simple Process
              </div>
            </div>

            <h2 className="fw-bold mb-3">How Affiliate Network Works</h2>
            <p className="text-muted">
              Get started with professional Deployment advisory in four simple
              steps
            </p>
          </div>

          {/* Steps */}
          <div className="row g-4 ">
            {/* Step 1 */}
            <div className="col-md-3 col-12 ">
              <div className="d-flex align-items-start gap-3">
                <div
                  className="d-flex align-items-center justify-content-center rounded-circle flex-shrink-0 bg-primary "
                  style={{ width: "80px", height: "80px" }}
                >
                  <i className="fa-solid fa-hand-pointer fa-2x text-white"></i>
                </div>

                <div>
                  <h6 className="fw-bold mb-2">Choose Your Service</h6>
                  <p className="text-muted small mb-0">
                    Select B2B Marketplace, Lead Generation Platform, Broker,
                    Comparison Service or Opportunities.
                  </p>
                </div>
              </div>
            </div>

            {/* Step 2 */}
            <div className="col-md-3 col-12">
              <div className="d-flex align-items-start gap-3">
                <div
                  className="d-flex align-items-center justify-content-center rounded-circle flex-shrink-0 bg-primary"
                  style={{ width: "80px", height: "80px" }}
                >
                  <i className="fa-solid fa-lightbulb fa-2x text-white"></i>
                </div>

                <div>
                  <h6 className="fw-bold mb-2">Get Expert Recommendations</h6>
                  <p className="text-muted small mb-0">
                    From selecting the right service to executing with
                    confidence.
                  </p>
                </div>
              </div>
            </div>

            {/* Step 3 */}
            <div className="col-md-3 col-12">
              <div className="d-flex align-items-start gap-3">
                <div
                  className="d-flex align-items-center justify-content-center rounded-circle flex-shrink-0 bg-primary"
                  style={{ width: "80px", height: "80px" }}
                >
                  <i className="fa-solid fa-chart-line fa-2x text-white"></i>
                </div>

                <div>
                  <h6 className="fw-bold mb-2">Track Everything Live</h6>
                  <p className="text-muted small mb-0">
                    Select. Get Guidance. Track Live. Act Confidently.
                  </p>
                </div>
              </div>
            </div>

            {/* Step 4 */}
            <div className="col-md-3 col-12">
              <div className="d-flex align-items-start gap-3">
                <div
                  className="d-flex align-items-center justify-content-center rounded-circle flex-shrink-0 bg-primary"
                  style={{ width: "80px", height: "80px" }}
                >
                  <i className="fa-solid fa-shield fa-2x text-white"></i>
                </div>

                <div>
                  <h6 className="fw-bold mb-2">Act with Confidence</h6>
                  <p className="text-muted small mb-0">
                    Follow structured advice no emotional decisions.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/*section 6*/}
      <section className="py-5 poppins-regular bg-secondary bg-opacity-10">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-md-6 d-flex flex-column justify-content-center">
              <h1 className="fw-semibold">
                Real-Time Recommendations at Your Finger Tips
              </h1>
              <p className="mb-4 mt-2">
                Stay ahead with live updates, smart alerts, and personalized
                suggestions across cloud, local, and hybrid platforms - all at
                your fingertips.
              </p>
            </div>
            <div className="col-md-6" data-aos="fade-up">
              <div className="row g-md-3">
                <div className="col-md-4 col-4">
                  <img src="mob2.png" className="img-fluid" alt="logo" />
                </div>
                <div className="col-md-4 col-4">
                  <img src="mob1.png" className="img-fluid" alt="logo" />
                </div>
                <div className="col-md-4 col-4">
                  <img src="mob3.png" className="img-fluid" alt="logo" />
                </div>
              </div>
            </div>
            {/* <div className="col-12 d-block d-md-none" data-aos="fade-up">
              <div
                id="mobileCarousel"
                className="carousel slide"
                data-bs-ride="carousel"
              >
                <div className="carousel-inner text-center">
                  <div className="carousel-item active">
                    <img src="mob2.svg" className="img-fluid" alt="logo" />
                  </div>

                  <div className="carousel-item">
                    <img src="mob1.svg" className="img-fluid" alt="logo" />
                  </div>

                  <div className="carousel-item">
                    <img src="mob3.svg" className="img-fluid" alt="logo" />
                  </div>
                </div>
              </div>
            </div> */}
          </div>
        </div>
      </section>

      {/*section 7*/}
      <section className="py-5 poppins-regular" data-aos="fade-up ">
        <div className="container">
          <div className="text-start mb-5">
            <h2 className="fw-bold mb-3">Frequently Asked Questions</h2>
            <p className="text-muted mb-0">
              Visit our FAQ section for answers to common queries.
            </p>
          </div>

          {/* Flush Accordion FAQ */}
          <div className="accordion accordion-flush mx-auto" id="faqAccordion">
            {/* FAQ 1 */}
            <div className="accordion-item">
              <h2 className="accordion-header" id="faq1">
                <button
                  className="accordion-button collapsed"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#collapse1"
                  aria-expanded="false"
                  aria-controls="collapse1"
                >
                  What is the B2B Marketplace?
                </button>
              </h2>
              <div
                id="collapse1"
                className="accordion-collapse collapse"
                aria-labelledby="faq1"
                data-bs-parent="#faqAccordion"
              >
                <div className="accordion-body text-muted">
                  The B2B Marketplace is a platform that connects brokers,
                  introducing brokers (IBs), affiliates, signal providers,
                  fintech companies, and agencies in a single ecosystem. It
                  allows businesses to find verified partners, launch
                  partnership campaigns, manage multi-country distribution
                  networks, and expand into new markets efficiently.
                </div>
              </div>
            </div>

            {/* FAQ 2 */}
            <div className="accordion-item">
              <h2 className="accordion-header" id="faq2">
                <button
                  className="accordion-button collapsed"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#collapse2"
                  aria-expanded="false"
                  aria-controls="collapse2"
                >
                  How does the Lead Generation Platform help brokers?
                </button>
              </h2>
              <div
                id="collapse2"
                className="accordion-collapse collapse"
                aria-labelledby="faq2"
                data-bs-parent="#faqAccordion"
              >
                <div className="accordion-body text-muted">
                  The Lead Generation Platform delivers high-quality,
                  conversion-ready trader leads. Using data-driven marketing
                  strategies, it provides geo-targeted leads, verified email and
                  phone contacts, demo account registrations, and first-time
                  deposit (FTD) clients to help brokers grow their client base
                  effectively.
                </div>
              </div>
            </div>

            {/* FAQ 3 */}
            <div className="accordion-item">
              <h2 className="accordion-header" id="faq3">
                <button
                  className="accordion-button collapsed"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#collapse3"
                  aria-expanded="false"
                  aria-controls="collapse3"
                >
                  What is the Broker Comparison Service?
                </button>
              </h2>
              <div
                id="collapse3"
                className="accordion-collapse collapse"
                aria-labelledby="faq3"
                data-bs-parent="#faqAccordion"
              >
                <div className="accordion-body text-muted">
                  The Broker Comparison Service is an independent evaluation and
                  ranking platform for traders. It provides objective insights
                  into broker offerings, covering spreads, commissions,
                  deposit/withdrawal methods, customer support, and user
                  reviews. This helps traders select the most suitable broker
                  for their needs.
                </div>
              </div>
            </div>

            {/* FAQ 4 */}
            <div className="accordion-item">
              <h2 className="accordion-header" id="faq4">
                <button
                  className="accordion-button collapsed"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#collapse4"
                  aria-expanded="false"
                  aria-controls="collapse4"
                >
                  Who can benefit from your services?
                </button>
              </h2>
              <div
                id="collapse4"
                className="accordion-collapse collapse"
                aria-labelledby="faq4"
                data-bs-parent="#faqAccordion"
              >
                <div className="accordion-body text-muted">
                  Our services are designed for brokers, affiliates, fintech
                  companies, agencies, and other financial service providers who
                  are looking to expand partnerships, generate quality leads,
                  and provide clients with reliable broker information.
                </div>
              </div>
            </div>

            {/* FAQ 5 */}
            <div className="accordion-item">
              <h2 className="accordion-header" id="faq5">
                <button
                  className="accordion-button collapsed"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#collapse5"
                  aria-expanded="false"
                  aria-controls="collapse5"
                >
                  How can I get started?
                </button>
              </h2>
              <div
                id="collapse5"
                className="accordion-collapse collapse"
                aria-labelledby="faq5"
                data-bs-parent="#faqAccordion"
              >
                <div className="accordion-body text-muted">
                  You can start by clicking the “Get Started” button on the
                  service card of your choice. Each service provides a
                  streamlined onboarding process tailored to meet your business
                  objectives.
                </div>
              </div>
            </div>

            {/* FAQ 6 */}
            <div className="accordion-item">
              <h2 className="accordion-header" id="faq6">
                <button
                  className="accordion-button collapsed"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#collapse6"
                  aria-expanded="false"
                  aria-controls="collapse6"
                >
                  Are your leads verified?
                </button>
              </h2>
              <div
                id="collapse6"
                className="accordion-collapse collapse"
                aria-labelledby="faq6"
                data-bs-parent="#faqAccordion"
              >
                <div className="accordion-body text-muted">
                  Yes! Our Lead Generation Platform ensures that all trader
                  leads are verified, including email addresses and phone
                  numbers, guaranteeing high-quality prospects that are ready
                  for conversion.
                </div>
              </div>
            </div>

            {/* FAQ 7 */}
            <div className="accordion-item">
              <h2 className="accordion-header" id="faq7">
                <button
                  className="accordion-button collapsed"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#collapse7"
                  aria-expanded="false"
                  aria-controls="collapse7"
                >
                  Can your services help expand internationally?
                </button>
              </h2>
              <div
                id="collapse7"
                className="accordion-collapse collapse"
                aria-labelledby="faq7"
                data-bs-parent="#faqAccordion"
              >
                <div className="accordion-body text-muted">
                  Absolutely. Our B2B Marketplace and Lead Generation Platform
                  are designed to support multi-country distribution and
                  partnerships, helping you expand your business into new
                  markets globally.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/*Section 8*/}

      <section
        className="py-5 text-center text-light poppins-regular "
        data-aos="fade-up"
        style={{
          background:
            "linear-gradient(210deg, #0068EF 0%, #0182C3 50%, #00A15A 100%)",
        }}
      >
        <div className="container">
          <h2 className="fw-semibold text-dark">
            Start Your Journey Confidently with Us
          </h2>

          <p className="mt-2 text-dark">
            We are always here for you and will guide you at every step.
            <br /> Need any help? Contact our support team!
          </p>

          {/* 
<h4 className=" fw-semibold text-dark">
                Need any help? Contact To Our Support Team!
              </h4> */}

          {/* Contact Info */}
          <p className="mt-3 fw-semibold text-dark">
            <i className="fa-solid fa-phone me-2 text-dark "></i> 8000 816 688
            <span className="mx-2 text-dark">|</span>
            <i className="fa-regular fa-envelope me-2 text-dark"></i>
            support@affiliatenetwork.com
          </p>

          {/* Buttons */}
          <div className="d-flex justify-content-center gap-3 mt-4 flex-wrap">
            <button
              className="btn btn-dark px-4 py-2 rounded-3"
              onClick={() => navigate("/package")}
            >
              Start Free
            </button>

            <button
              className="btn  btn-success px-4 py-2 rounded-3"
              onClick={() => navigate("/Contect")}
            >
              Contact Us
            </button>
          </div>
        </div>
      </section>
    </>
  );
}

export default Dashboard;
