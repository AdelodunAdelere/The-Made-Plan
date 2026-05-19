import "../styles/Footer.css";

const Footer = ({ logoSrc }) => (
  <footer className="footer">
    <div className="footer__inner">
      <div className="footer__brand">
        <img src={logoSrc} alt="The Made Plan" className="footer__logo" />
        <span className="footer__name">The Made Plan Limited</span>
      </div>

      <p className="footer__copy">
        © 2025 The Made Plan Limited · Abuja, FCT, Nigeria
      </p>

      <p className="footer__tagline">
        Where Every Detail Is Made Perfect
      </p>
    </div>
  </footer>
);

export default Footer;
