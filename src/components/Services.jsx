import Divider from "./Divider";
import "../styles/Services.css";

const SERVICES = [
  {
    icon: "🎤",
    title: "Live Recordings & Performances",
    desc: "Professional audio recording and live performance services for artists, events, and productions — capturing every moment with clarity and creativity.",
  },
  {
    icon: "💍",
    title: "Wedding Planning",
    desc: "From intimate ceremonies to grand celebrations — full-service coordination, theme design, and flawless execution.",
  },
  {
    icon: "⛪",
    title: "Church & Religious Events",
    desc: "Conventions, crusades, anniversaries, and faith community gatherings managed with reverence and precision.",
  },
  {
    icon: "🏢",
    title: "Corporate Events",
    desc: "Conferences, product launches, team events, and corporate galas delivered to the highest professional standard.",
  },
  {
    icon: "🎂",
    title: "Birthdays & Milestones",
    desc: "Memorable celebrations for every milestone — birthdays, graduations, christenings, and life achievements.",
  },
  {
    icon: "🕊️",
    title: "Burial & Memorial Services",
    desc: "Dignified, beautifully organised memorial events that honour and celebrate precious lives.",
  },
  {
    icon: "💌",
    title: "Proposal Planning",
    desc: "Bespoke romantic proposal experiences, fully decorated and perfectly curated to your love story.",
  },
  {
    icon: "🏡",
    title: "Interior Decoration",
    desc: "Event and space décor design — from concept and mood boards to full setup, teardown, and floral styling.",
  },
  {
    icon: "🎓",
    title: "School & Graduation Events",
    desc: "Graduation ceremonies, speech days, and academic celebrations executed with pride and distinction.",
  },
];

const Services = () => (
  <section id="services" className="services">
    <div className="services__inner">
      <span className="section-eyebrow">What We Do</span>
      <h2 className="section-title">Our Services</h2>
      <Divider />
      <p className="section-body">
        A comprehensive suite of event and decoration services — designed to
        serve every market segment with the same standard of excellence.
      </p>

      <div className="services__grid">
        {SERVICES.map(({ icon, title, desc }) => (
          <article key={title} className="services__card">
            <span className="services__icon" aria-hidden="true">{icon}</span>
            <h3 className="services__card-title">{title}</h3>
            <p className="services__card-desc">{desc}</p>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default Services;
