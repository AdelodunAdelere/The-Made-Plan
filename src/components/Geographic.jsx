import Divider from "./Divider";
import "../styles/Geographic.css";

const STATES = [
  {
    city: "Abuja (FCT)",
    caption: "Headquarters",
    desc: "Corporate events, weddings & church gatherings",
    priority: true,
    isHQ: true,
  },
  {
    city: "Lagos State",
    caption: "Phase 1 Entry",
    desc: "Nigeria's largest and most premium events market",
    priority: true,
    isHQ: false,
  },
  {
    city: "Edo State",
    caption: "Benin City",
    desc: "Rich Pentecostal church community & elaborate cultural ceremonies",
    priority: false,
    isHQ: false,
  },
  {
    city: "Delta State",
    caption: "Asaba & Warri",
    desc: "Oil-belt wealth — grand weddings, burials & corporate events",
    priority: false,
    isHQ: false,
  },
  {
    city: "Kogi State",
    caption: "Lokoja",
    desc: "Central Nigeria hub — growing middle-class community",
    priority: false,
    isHQ: false,
  },
];

const Geographic = () => (
  <section id="geographic" className="geographic">
    <div className="geographic__inner">
      <span className="section-eyebrow">Where We Operate</span>
      <h2 className="section-title">Geographic Coverage</h2>
      <Divider />
      <p className="section-body">
        Launching from Abuja and strategically expanding across Nigeria's most
        vibrant event markets — with local coordinators in every state.
      </p>

      <div className="geographic__grid">
        {STATES.map(({ city, caption, desc, priority, isHQ }) => (
          <div
            key={city}
            className={`geographic__card${priority ? " geographic__card--priority" : ""}`}
          >
            <p className="geographic__caption">{caption}</p>
            <h3 className="geographic__name">{city}</h3>
            <p className="geographic__desc">{desc}</p>
            {isHQ && <span className="geographic__hq-badge">HQ</span>}
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Geographic;
