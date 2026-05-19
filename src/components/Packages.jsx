import Divider from "./Divider";
import "../styles/Packages.css";

const PACKAGES = [
  {
    tier: "Tier 1",
    name: "The Essentials",
    price: "₦50,000 – ₦300,000",
    ideal: "Young couples, community groups, first-time clients",
    featured: false,
    features: [
      "Event concept & basic timeline",
      "Venue sourcing & vendor recommendations",
      "Day-of coordination (up to 8 hours)",
      "Basic décor setup & teardown supervision",
      "1 planning consultation session",
      "WhatsApp-based client communication",
    ],
  },
  {
    tier: "Tier 2",
    name: "The Signature",
    price: "₦300,000 – ₦1,200,000",
    ideal: "Middle-class families, churches, small businesses",
    featured: true,
    features: [
      "Full event planning from brief to execution",
      "Custom theme design & mood board",
      "Vendor management (catering, photography, DJ/MC)",
      "Budget tracking & cost optimisation",
      "Full décor setup + floral arrangements",
      "3 planning meetings + unlimited messaging",
      "Event day team (planner + 1–2 assistants)",
      "Post-event report & photo documentation",
    ],
  },
  {
    tier: "Tier 3",
    name: "The Grand Plan",
    price: "₦1,200,000 – ₦5,000,000+",
    ideal: "High-net-worth individuals, corporations, luxury weddings",
    featured: false,
    features: [
      "Bespoke full-service event production",
      "Custom interior + exterior décor design",
      "Luxury vendor network (top photographers, chefs, AV)",
      "Multiple venue walkthroughs + rehearsals",
      "Dedicated senior event director",
      "Full team on event day (5–10 staff)",
      "Live event management & crisis handling",
      "Media coverage coordination",
      "Post-event highlight reel coordination",
    ],
  },
];

const PackageCard = ({ pkg, isLast }) => {
  const variant = pkg.featured ? "featured" : "default";
  return (
    <article
      className={`packages__card${pkg.featured ? " packages__card--featured" : ""}${isLast ? " packages__card--last" : ""}`}
    >
      {pkg.featured && <div className="packages__badge">Most Popular</div>}
      {pkg.featured && <div className="packages__badge-spacer" aria-hidden="true" />}

      <p className={`packages__tier packages__tier--${variant}`}>{pkg.tier}</p>
      <h3 className={`packages__name packages__name--${variant}`}>{pkg.name}</h3>
      <p className={`packages__price packages__price--${variant}`}>{pkg.price}</p>
      <p className={`packages__ideal packages__ideal--${variant}`}>
        Ideal for: {pkg.ideal}
      </p>

      <ul className="packages__features">
        {pkg.features.map((f) => (
          <li key={f} className="packages__feature">
            <span className={`packages__check packages__check--${variant}`} aria-hidden="true">✓</span>
            <span className={`packages__feature-text--${variant}`}>{f}</span>
          </li>
        ))}
      </ul>
    </article>
  );
};

const Packages = () => (
  <section id="packages" className="packages">
    <div className="packages__inner">
      <span className="section-eyebrow">Pricing &amp; Packages</span>
      <h2 className="section-title">Three Tiers, One Standard of Excellence</h2>
      <Divider />
      <p className="section-body">
        Clear, transparent packages designed for every budget — from modest
        celebrations to grand luxury events.
      </p>

      <div className="packages__grid">
        {PACKAGES.map((pkg, i) => (
          <PackageCard key={pkg.name} pkg={pkg} isLast={i === PACKAGES.length - 1} />
        ))}
      </div>

      <p className="packages__footnote">
        We also offer percentage-based fees (15–20% of total event budget) for
        large premium events, and an hourly consultation rate of
        ₦10,000 – ₦35,000/hr for advisory-only clients.
      </p>
    </div>
  </section>
);

export default Packages;
