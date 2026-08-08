import "./Landing.css";
import Nav from "../components/Nav.jsx";
import Hero from "../components/Hero.jsx";
import HowItWorks from "../components/HowItWorks.jsx";
import Delivery from "../components/Delivery.jsx";
import Cta from "../components/Cta.jsx";
import Footer from "../components/Footer.jsx";
import { LanguageProvider } from "../i18n/LanguageContext.jsx";

export default function Landing() {
  return (
    <LanguageProvider>
      <div className="fn-page">
        <div className="fn-bg-glow" aria-hidden="true">
          <div className="fn-bg-glow-top" />
          <div className="fn-bg-glow-orb" />
        </div>

        <Nav />
        <Hero />
        <HowItWorks />
        <Delivery />
        <Cta />
        <Footer />
      </div>
    </LanguageProvider>
  );
}

