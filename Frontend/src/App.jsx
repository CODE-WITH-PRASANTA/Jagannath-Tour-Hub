import React, { useEffect, lazy, Suspense } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";

import "./App.css";

// ==========================================
// GLOBAL COMPONENTS
// These are visible on every page, so keep
// them as normal imports.
// ==========================================
import Topbar from "./Components/Topbar/Topbar";
import Navbar from "./Components/Navbar/Navbar";
import Footer from "./Components/footer/footer";
import FloatingForm from "./Components/FloatingForm/FloatingForm";
import FloatingIcons from "./Components/FloatingIcons/FloatingIcons";
import FloatingSupport from "./Components/FloatingSupport/FloatingSupport";

// ==========================================
// LAZY LOAD PAGES
// Pages are loaded only when their route
// is opened.
// ==========================================

// Home
const Home = lazy(() => import("./Page/Home/Home"));

// Car Rental
const SedanCar = lazy(() => import("./Page/SedanCar/SedanCar"));
const Suvcars = lazy(() => import("./Page/Suvcars/Suvcars"));
const LuxuryCars = lazy(() => import("./Page/LuxuryCars/LuxuryCars"));
const TempoTravell = lazy(() => import("./Page/TempoTravell/TempoTravell"));
const SmlCoach = lazy(() => import("./Page/SmlCoach/SmlCoach"));
const UrbaniaTraveller = lazy(() =>
  import("./Page/UrbaniaTraveller/UrbaniaTraveller")
);

// Tours
const Tours = lazy(() => import("./Page/Tours/Tours"));
const TourDetails = lazy(() =>
  import("./Page/TourDetails/TourDetails")
);

// Hotels
const Hotel = lazy(() => import("./Page/Hotel/Hotel"));
const HotelRoomDetails = lazy(() =>
  import("./Page/HotelRoomDetails/HotelRoomDetails")
);

// Other Pages
const About = lazy(() => import("./Page/About/About"));
const Contact = lazy(() => import("./Page/Contact/Contact"));
const Faqs = lazy(() => import("./Page/Faqs/Faqs"));
const Gallery = lazy(() => import("./Page/Gallery/Gallery"));

// Blog
const Blogs = lazy(() => import("./Page/Blogs/Blogs"));
const BLogDetails = lazy(() =>
  import("./Page/BLogDetails/BLogDetails")
);

// ==========================================
// PAGE LOADER
// ==========================================
const PageLoader = () => {
  return (
    <div className="page-loader">
      <div className="page-loader-spinner"></div>
    </div>
  );
};

// ==========================================
// SCROLL TO TOP
// ==========================================
const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    });
  }, [pathname]);

  return null;
};

// ==========================================
// APP
// ==========================================
const App = () => {
  return (
    <BrowserRouter>
      {/* Scroll to top on route change */}
      <ScrollToTop />

      {/* Topbar */}
      <Topbar />

      {/* Navbar */}
      <Navbar />

      {/* ==========================================
          LAZY LOADED ROUTES
      ========================================== */}
      <Suspense fallback={<PageLoader />}>
        <Routes>

          {/* ==========================================
              HOME
          ========================================== */}
          <Route
            path="/"
            element={<Home />}
          />

          {/* ==========================================
              CAR RENTAL
          ========================================== */}

          <Route
            path="/car-rental/sedan-cars"
            element={<SedanCar />}
          />

          <Route
            path="/car-rental/suv-cars"
            element={<Suvcars />}
          />

          <Route
            path="/car-rental/luxury-cars"
            element={<LuxuryCars />}
          />

          <Route
            path="/car-rental/tempo-travellers"
            element={<TempoTravell />}
          />

          <Route
            path="/car-rental/small-coach"
            element={<SmlCoach />}
          />

          <Route
            path="/car-rental/urbania-travellers"
            element={<UrbaniaTraveller />}
          />

          {/* ==========================================
              TOURS
          ========================================== */}

          <Route
            path="/tours"
            element={<Tours />}
          />

          <Route
            path="/tours/:slug"
            element={<TourDetails />}
          />

          <Route
            path="/tourdetails"
            element={<TourDetails />}
          />

          <Route
            path="/tourdetails/:slug"
            element={<TourDetails />}
          />

          {/* ==========================================
              HOTELS
          ========================================== */}

          <Route
            path="/hotel"
            element={<Hotel />}
          />

          <Route
            path="/hotel/:slug"
            element={<HotelRoomDetails />}
          />

          <Route
            path="/hotelroomdetails"
            element={<HotelRoomDetails />}
          />

          <Route
            path="/hotelroomdetails/:id"
            element={<HotelRoomDetails />}
          />

          {/* ==========================================
              OTHER PAGES
          ========================================== */}

          <Route
            path="/about"
            element={<About />}
          />

          <Route
            path="/contact"
            element={<Contact />}
          />

          <Route
            path="/faq"
            element={<Faqs />}
          />

          <Route
            path="/gallery"
            element={<Gallery />}
          />

          {/* ==========================================
              BLOG
          ========================================== */}

          <Route
            path="/blog"
            element={<Blogs />}
          />

          <Route
            path="/blogdetails"
            element={<BLogDetails />}
          />

        </Routes>
      </Suspense>

      {/* ==========================================
          FOOTER
      ========================================== */}
      <Footer />

      {/* Floating Social Icons */}
      <FloatingIcons />

      {/* ==========================================
          FLOATING ENQUIRY
      ========================================== */}
      <FloatingForm
        triggerOnLoad={false}
      />

      {/* Floating Support */}
      <FloatingSupport />

    </BrowserRouter>
  );
};

export default App;