import { useState, useEffect } from "react";
import "./styles/global.css";

import Navbar     from "./components/Navbar";
import Hero       from "./components/Hero";
import Stats      from "./components/Stats";
import About      from "./components/About";
import Services   from "./components/Services";
import Packages   from "./components/Packages";
import Process    from "./components/Process";
import Geographic from "./components/Geographic";
import Contact    from "./components/Contact";
import Footer     from "./components/Footer";

// ── Logo: replace LOGO_DATA_URL below with the actual base64 data URI
// e.g.  "data:image/jpeg;base64,/9j/4AAQ..."
// The file assets/logo.js exports this string.
import LOGO_SRC from "./assets/logo.jpg";

function App() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <Navbar
        scrolled={scrolled}
        logoSrc={LOGO_SRC}
        onScrollTo={scrollTo}
      />

      <main>
        <Hero       logoSrc={LOGO_SRC}  onScrollTo={scrollTo} />
        <Stats />
        <About />
        <Services />
        <Packages />
        <Process />
        <Geographic />
        <Contact    onScrollTo={scrollTo} />
      </main>

      <Footer logoSrc={LOGO_SRC} />
    </>
  );
}

export default App;
