import "@/App.css";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";

import { Toaster } from "sonner";
import { ContentProvider } from "./lib/content";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import AdsLanding from "./pages/AdsLanding";
import RequireAdmin from "./components/RequireAdmin";
import FloatingActions from "./components/FloatingActions";
import EmiBanner from "./components/EmiBanner";

import Services from "./pages/Services";
import Cities from "./pages/Cities";
import CityPage from "./pages/CityPage";
import BrandPage from "./pages/BrandPage";
import ModelPage from "./pages/ModelPage";
import { Contact, WarrantyPolicy } from "./pages/Support";
import Guides from "./pages/Guides";
import Book from "./pages/Book";
import About from "./pages/About";
import FAQ from "./pages/FAQ";
import PrivacyPolicy from "./pages/Privacy";
import TermsOfService from "./pages/Terms";
import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";
import NotFound from "./pages/NotFound";

function ScrollToTop() {
  const { pathname, search } = useLocation();
  useEffect(() => { window.scrollTo({ top: 0, behavior: "instant" }); }, [pathname, search]);
  return null;
}

function Shell({ children, plain = false }) {
  const { pathname } = useLocation();
  return (
    <>
      {!plain && <Header />}
      {pathname === "/" && <EmiBanner />}
      <main className="min-h-[60vh]">
        {children}
      </main>
      {!plain && <Footer />}
      {!plain && <FloatingActions />}
    </>
  );
}

function App() {
  return (
    <ContentProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Toaster position="top-center" richColors closeButton />
        <Routes>
          <Route path="/" element={<Shell><Home /></Shell>} />
          <Route path="/landing-page-google-ads" element={<AdsLanding />} />
          <Route path="/services" element={<Shell><Services /></Shell>} />
          <Route path="/cities" element={<Shell><Cities /></Shell>} />
          <Route path="/city/:city" element={<Shell><CityPage /></Shell>} />
          <Route path="/city/:city/:brand" element={<Shell><CityPage /></Shell>} />
          <Route path="/brand/:brand" element={<Shell><BrandPage /></Shell>} />
          <Route path="/:model/:repairSlug" element={<Shell><ModelPage /></Shell>} />
          <Route path="/:model/:repairSlug/:city" element={<Shell><ModelPage /></Shell>} />
          <Route path="/book" element={<Shell><Book /></Shell>} />
          <Route path="/contact-us" element={<Shell><Contact /></Shell>} />
          <Route path="/warranty-policy" element={<Shell><WarrantyPolicy /></Shell>} />
          <Route path="/blogs" element={<Shell><Guides /></Shell>} />
          <Route path="/about" element={<Shell><About /></Shell>} />
          <Route path="/faq" element={<Shell><FAQ /></Shell>} />
          <Route path="/privacy" element={<Shell><PrivacyPolicy /></Shell>} />
          <Route path="/terms" element={<Shell><TermsOfService /></Shell>} />
          <Route path="/admin/login" element={<Shell><AdminLogin /></Shell>} />
          <Route path="/admin" element={<Shell><RequireAdmin><AdminDashboard /></RequireAdmin></Shell>} />
          <Route path="*" element={<Shell><NotFound /></Shell>} />
        </Routes>
      </BrowserRouter>
    </ContentProvider>
  );
}

export default App;
