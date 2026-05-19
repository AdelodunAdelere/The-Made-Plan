import "../styles/Hero.css";

const Hero = ({ logoSrc, onScrollTo }) => (
  <section id="hero" className="hero">
    {/* Ambient glow */}
    <div className="hero__glow" aria-hidden="true" />

    {/* Corner decorations */}
    <div className="hero__corner hero__corner--tl" aria-hidden="true" />
    <div className="hero__corner hero__corner--tr" aria-hidden="true" />
    <div className="hero__corner hero__corner--bl" aria-hidden="true" />
    <div className="hero__corner hero__corner--br" aria-hidden="true" />

    <div className="hero__content">
      <img
        src={logoSrc}
        alt="The Made Plan Limited"
        className="hero__logo"
      />

      <p className="hero__eyebrow">Nigeria's Premier Event Management Company</p>

      <h1 className="hero__title">
        The Made Plan<br />Limited
      </h1>

      <p className="hero__tagline">✦ Where Every Detail Is Made Perfect ✦</p>

      <p className="hero__subtext">
        A full-service event planning and interior decoration company founded on
        Christian values of excellence, integrity, and purpose. Serving Abuja,
        Lagos, Edo, Delta, and Kogi State.
      </p>

      <div className="hero__btns">
        <button className="btn-primary" onClick={() => onScrollTo("services")}>
          Explore Our Services
        </button>
        <button className="btn-outline" onClick={() => onScrollTo("packages")}>
          View Packages
        </button>
      </div>
    </div>
  </section>
);

export default Hero;
