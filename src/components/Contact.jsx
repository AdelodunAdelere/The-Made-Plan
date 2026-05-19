import Divider from "./Divider";
import "../styles/Contact.css";

const CONTACT_ITEMS = [
  {
    icon: "✉️",
    label: "Email Us",
    value: "info@themadeplan.com",
    href: "mailto:info@themadeplan.com",
  },
  {
    icon: "🌐",
    label: "Visit Our Website",
    value: "www.themadeplan.com",
    href: "https://www.themadeplan.com",
  },
  {
    icon: "📱",
    label: "Follow Us",
    value: "@TheMadePlanLtd",
    socials: ["Instagram", "Facebook", "TikTok"],
  },
];

const Contact = ({ onScrollTo }) => (
  <section id="contact" className="contact">
    <span className="section-eyebrow">Get In Touch</span>

    <h2 className="section-title">
      Let's Plan Something Extraordinary
    </h2>

    <Divider />

    <p className="section-body">
      Tell us about your event. We respond to every inquiry within 1 hour, and
      your first consultation is completely free.
    </p>

    <div className="contact__grid">
      {CONTACT_ITEMS.map(({ icon, label, value, href, socials }) => (
        <div key={label} className="contact__item">
          <span className="contact__icon" aria-hidden="true">{icon}</span>
          <p className="contact__label">{label}</p>
          {href ? (
            <p className="contact__value">
              <a href={href} target="_blank" rel="noopener noreferrer">
                {value}
              </a>
            </p>
          ) : (
            <>
              <p className="contact__value">{value}</p>
              {socials && (
                <div className="contact__socials">
                  {socials.map((s) => (
                    <span key={s} className="contact__social-link">{s}</span>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      ))}
    </div>

    <div className="contact__bottom">
      <p className="contact__location">
        Headquartered in Abuja, FCT · Serving all of Nigeria
      </p>
      <button
        className="btn-primary"
        onClick={() => {
          const el = document.getElementById("contact");
          if (el) el.scrollIntoView({ behavior: "smooth" });
        }}
      >
        Book a Free Consultation
      </button>
    </div>
  </section>
);

export default Contact;
