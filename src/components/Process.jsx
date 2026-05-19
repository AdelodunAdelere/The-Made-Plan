import Divider from "./Divider";
import "../styles/Process.css";

const STEPS = [
  {
    num: "01",
    title: "Inquiry",
    desc: "Contact us via WhatsApp, Instagram DM, or our website. Auto-reply confirms receipt within 1 hour.",
  },
  {
    num: "02",
    title: "Consultation",
    desc: "Free 30-minute call or meeting to understand your brief, budget, and vision.",
  },
  {
    num: "03",
    title: "Proposal",
    desc: "Customised written proposal delivered within 24–48 hours with package options and pricing.",
  },
  {
    num: "04",
    title: "Contract & Deposit",
    desc: "Signed contract + 50% deposit before work begins. Balance due 2 weeks before the event.",
  },
  {
    num: "05",
    title: "Planning",
    desc: "Vendor sourcing, timeline creation, venue booking, and décor planning begins immediately.",
  },
  {
    num: "06",
    title: "Pre-Event Briefing",
    desc: "Final walkthrough 1 week before. All vendors, logistics, and timelines confirmed.",
  },
  {
    num: "07",
    title: "Execution",
    desc: "Full team on-ground. Event director manages every detail. Problems resolved invisibly.",
  },
  {
    num: "08",
    title: "After-Care",
    desc: "Client debrief, photo delivery, Google review request, and referral programme invite.",
  },
];

const Process = () => (
  <section id="process" className="process">
    <div className="process__inner">
      <span className="section-eyebrow">How It Works</span>
      <h2 className="section-title">Our Client Journey</h2>
      <Divider />
      <p className="section-body">
        From the first message to the final guest — we manage every step with
        care, precision, and heart.
      </p>

      <div className="process__grid">
        {STEPS.map(({ num, title, desc }) => (
          <div key={num} className="process__step">
            <div className="process__num" aria-hidden="true">{num}</div>
            <h3 className="process__title">{title}</h3>
            <p className="process__desc">{desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Process;
