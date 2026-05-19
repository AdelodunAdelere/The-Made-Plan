import Divider from "./Divider";
import "../styles/About.css";

const VALUES = [
  "Excellence",
  "Integrity",
  "Faith & Purpose",
  "Creativity",
  "Client-First",
  "Growth Mindset",
];

const About = () => (
  <section id="about" className="about">
    <div className="about__inner">

      {/* Left — text */}
      <div>
        <span className="section-eyebrow">Who We Are</span>
        <h2 className="section-title">
          Built on Faith,<br />Driven by Excellence
        </h2>
        <Divider />

        <p className="about__body">
          The Made Plan Limited is a purpose-built event planning enterprise
          headquartered in Abuja, FCT, Nigeria. We are a conservative
          Christian-led company that prioritises dignified, purpose-driven
          celebrations — serving individuals, families, churches, and
          corporations across five high-potential states.
        </p>
        <p className="about__body">
          We don't just coordinate — we design, decorate, source vendors, manage
          logistics, and follow through to the last guest. Clients get one
          number to call.
        </p>

        <span className="about__values-label">Our Core Values</span>
        <div className="about__values">
          {VALUES.map((v) => (
            <div key={v} className="about__value-pill">
              <div className="about__value-dot" aria-hidden="true" />
              <span className="about__value-text">{v}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Right — quote + cards */}
      <div>
        <blockquote className="about__quote">
          <p className="about__quote-text">
            "To deliver flawlessly planned, beautifully executed, and
            meaningfully personalised events for every client — from the modest
            ceremony to the grand celebration."
          </p>
          <cite className="about__quote-attr">— Our Mission Statement</cite>
        </blockquote>

        <div className="about__cards">
          <div className="about__card">
            <p className="about__card-heading">Our Vision</p>
            <p className="about__card-body">
              To be Nigeria's most trusted, celebrated, and profitable
              full-service event planning and interior decoration brand.
            </p>
          </div>
          <div className="about__card">
            <p className="about__card-heading">Our Advantage</p>
            <p className="about__card-body">
              Faith-aligned excellence, end-to-end service, and multi-tier
              accessibility at every budget level.
            </p>
          </div>
        </div>
      </div>

    </div>
  </section>
);

export default About;
