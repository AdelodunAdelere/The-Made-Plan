import "../styles/Stats.css";

const STATS = [
  { num: "7+",    label: "Service Lines"           },
  { num: "5",     label: "States at Launch"         },
  { num: "₦29M+", label: "Year 1 Revenue Target"    },
  { num: "2025",  label: "Year of Incorporation"    },
];

const Stats = () => (
  <div className="stats" aria-label="Company highlights">
    <div className="stats__grid">
      {STATS.map(({ num, label }) => (
        <div key={label} className="stats__item">
          <div className="stats__num">{num}</div>
          <div className="stats__label">{label}</div>
        </div>
      ))}
    </div>
  </div>
);

export default Stats;
