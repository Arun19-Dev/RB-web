import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import SimpleHome from "./SimpleHome";
import About from "./pages/About";
import Services from "./pages/Services";
import Contact from "./pages/Contact";
import DriverPage from "./pages/DriverPage";
import MechanicPage from "./pages/MechanicPage";
import ReportIssue from "./pages/ReportIssue";
import TermsOfService from "./pages/TermsOfService";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import CookiePolicy from "./pages/CookiePolicy";
import OurTeam from "./pages/OurTeam";
import Careers from "./pages/Careers";
import Blog from "./pages/Blog";
import Press from "./pages/Press";

function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="App">
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<SimpleHome />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/drivers" element={<DriverPage />} />
            <Route path="/mechanics" element={<MechanicPage />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/report-issue" element={<ReportIssue />} />
            <Route path="/terms-of-service" element={<TermsOfService />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/cookie-policy" element={<CookiePolicy />} />
            <Route path="/our-team" element={<OurTeam />} />
            <Route path="/careers" element={<Careers />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/press" element={<Press />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
