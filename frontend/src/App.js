import "./App.css";
import "@fortawesome/fontawesome-free/css/all.min.css";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { Elements } from "@stripe/react-stripe-js";
import { stripePromise } from "./stripe";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Dashboard from "./pages/Dashboard";
import Navbar from "./pages/Navbar";
import Footer from "./pages/Footer";
import Package from "./pages/package";
import Login from "./pages/Login";
import Contect from "./pages/Contect";
import Checkout from "./pages/Checkout";
import StartFree from "./pages/Startfree";
import Confirmation from "./pages/Confirmation";
import Services from "./pages/Services";
import Profile from "./pages/profile";
import Deployment from "./pages/Deployment";
import AffiliateServices from "./pages/AffiliateServices";
import FintechServices from "./pages/FintechServices"
import EcommerceServices from "./pages/EcommerceServices"
import Checkoutuser from "./pages/Checkoutuser"
import ConfirmationUser from "./pages/ConfirmationUser"

import "./Assiest/fonts.css";
import { useEffect } from "react";

// Scroll to top on route change
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

// Layout with conditional Navbar & Footer
function Layout() {
  const location = useLocation();

  // Pages where Navbar and Footer should be hidden
const hideLayoutPaths = [
  "/checkout",
  "/confirmation",
  "/login",
  "/startfree",
  "/checkoutuser",
  "/ConfirmationUser"
];

  const hideLayout = hideLayoutPaths.includes(location.pathname);

  return (
    <>
      {!hideLayout && <Navbar />}

      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/package" element={<Package />} />
        <Route path="/login" element={<Login />} />
        <Route path="/contect" element={<Contect />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/startfree" element={<StartFree />} />
        <Route path="/services" element={<Services />} />
        <Route path="/confirmation" element={<Confirmation />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/Deployment" element={<Deployment />} />
        <Route path="/AffiliateServices" element={<AffiliateServices />} />
        <Route path="/FintechServices" element={<FintechServices />} />
        <Route path="/EcommerceServices" element={<EcommerceServices />} />
        <Route path="/checkoutuser" element={<Checkoutuser />} />
        <Route path="/ConfirmationUser" element={<ConfirmationUser />} />
      </Routes>

      {!hideLayout && <Footer />}
    </>
  );
}

// Main App
function App() {
  return (
    <Elements stripe={stripePromise}>
      <BrowserRouter>
        <ScrollToTop />
        <Layout />

        {/* Global Toast Container */}
        <ToastContainer
          position="top-right"
          autoClose={3000}
          hideProgressBar={false}
          newestOnTop
          closeOnClick
          pauseOnHover
          draggable
          theme="colored"
        />
      </BrowserRouter>
    </Elements>
  );
}

export default App;