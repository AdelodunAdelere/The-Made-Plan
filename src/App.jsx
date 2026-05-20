import { useState, useEffect } from "react";
import "./styles/global.css";

import Navbar      from "./components/Navbar";
import Hero        from "./components/Hero";
import Stats       from "./components/Stats";
import About       from "./components/About";
import Services    from "./components/Services";
import Packages    from "./components/Packages";
import Process     from "./components/Process";
import Geographic  from "./components/Geographic";
import Contact     from "./components/Contact";
import Footer      from "./components/Footer";
import BookingPage from "./components/BookingPage";

import LOGO_SRC from "./assets/logo.jpg";

function App() {
  const [scrolled,     setScrolled]     = useState(false);
  const [showBooking,  setShowBooking]  = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Scroll to top when switching pages
  const openBooking = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setShowBooking(true);
  };

  const closeBooking = () => {
    setShowBooking(false);
    window.scrollTo({ top: 0 });
  };

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  // ── Booking page ──────────────────────────────────────────────────
  if (showBooking) {
    return (
      <BookingPage
        logoSrc={LOGO_SRC}
        onBack={closeBooking}
      />
    );
  }

  // ── Main site ─────────────────────────────────────────────────────
  return (
    <>
      <Navbar
        scrolled={scrolled}
        logoSrc={LOGO_SRC}
        onScrollTo={scrollTo}
      />

      <main>
        <Hero      logoSrc={LOGO_SRC}  onScrollTo={scrollTo} />
        <Stats />
        <About />
        <Services />
        <Packages />
        <Process />
        <Geographic />
        <Contact   onScrollTo={scrollTo} onBooking={openBooking} />
      </main>

      <Footer logoSrc={LOGO_SRC} />
    </>
  );
}

export default App;
