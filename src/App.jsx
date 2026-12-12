import { useEffect } from "react";
import { HelmetProvider } from "react-helmet-async";
import { MotionConfig } from "framer-motion";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import LandingPage from "./pages/LandingPage";

export default function App() {
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id)
      document.getElementById(id)?.scrollIntoView({ behavior: "instant" });
  }, []);
  return (
    <HelmetProvider>
      <MotionConfig reducedMotion="user">
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <div className="min-h-screen bg-ink text-bone">
          <Navbar />
          <main id="main" tabIndex={-1}>
            <LandingPage />
          </main>
          <Footer />
        </div>
      </MotionConfig>
    </HelmetProvider>
  );
}
