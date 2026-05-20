import { useState } from "react";
import Divider from "./Divider";
import "../styles/BookingPage.css";

const SERVICES = [
  "Wedding Planning",
  "Church & Religious Events",
  "Corporate Events",
  "Birthdays & Milestones",
  "Burial & Memorial Services",
  "Proposal Planning",
  "Interior Decoration",
  "School & Graduation Events",
];

const TIERS = [
  { label: "Tier 1 — The Essentials (₦50,000 – ₦300,000)",       value: "Tier 1 – The Essentials"  },
  { label: "Tier 2 — The Signature (₦300,000 – ₦1,200,000)",     value: "Tier 2 – The Signature"   },
  { label: "Tier 3 — The Grand Plan (₦1,200,000 – ₦5,000,000+)", value: "Tier 3 – The Grand Plan"  },
];

const INITIAL = {
  fullName:   "",
  email:      "",
  phone:      "",
  service:    "",
  tier:       "",
  eventDate:  "",
  guestCount: "",
  location:   "",
  message:    "",
};

const BookingPage = ({ logoSrc, onBack }) => {
  const [form,   setForm]   = useState(INITIAL);
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const [errors, setErrors] = useState({});

  // ── Validation ────────────────────────────────────────────────────
  const validate = () => {
    const e = {};
    if (!form.fullName.trim()) e.fullName = "Full name is required.";
    if (!form.email.trim())    e.email    = "Email address is required.";
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = "Enter a valid email.";
    if (!form.phone.trim())    e.phone    = "Phone number is required.";
    if (!form.service)         e.service  = "Please select a service.";
    if (!form.tier)            e.tier     = "Please select a package tier.";
    return e;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: "" }));
  };

  // ── Submit — sends to Express backend ────────────────────────────
  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }

    setStatus("sending");
    try {
      const res = await fetch("http://localhost:4000/api/booking", {
        method:  "POST",
        headers: { "Content-Type": "application/json" },
        body:    JSON.stringify({
          from_name:   form.fullName,
          from_email:  form.email,
          phone:       form.phone,
          service:     form.service,
          tier:        form.tier,
          event_date:  form.eventDate  || "Not specified",
          guest_count: form.guestCount || "Not specified",
          location:    form.location   || "Not specified",
          message:     form.message    || "None",
        }),
      });
      const data = await res.json();
      if (data.success) {
        setStatus("success");
        setForm(INITIAL);
      } else {
        setStatus("error");
      }
    } catch (err) {
      console.error("Fetch error:", err);
      setStatus("error");
    }
  };

  // ── Success screen ────────────────────────────────────────────────
  if (status === "success") {
    return (
      <div className="booking-success">
        <div className="booking-success__inner">
          <img src={logoSrc} alt="The Made Plan" className="booking-success__logo" />
          <div className="booking-success__icon">✦</div>
          <h2 className="booking-success__title">Booking Received!</h2>
          <p className="booking-success__msg">
            We have received your booking request. We will reach out to you
            within <strong>1 hour</strong> to confirm your consultation.
          </p>
          <p className="booking-success__sub">
            Keep an eye on <strong>{form.email || "your inbox"}</strong> — or
            check your spam folder just in case.
          </p>
          <button className="btn-primary" onClick={onBack}>
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  // ── Form ──────────────────────────────────────────────────────────
  return (
    <div className="booking">
      <div className="booking__header">
        <button className="booking__back" onClick={onBack} aria-label="Back to home">
          ← Back
        </button>
        <img src={logoSrc} alt="The Made Plan" className="booking__logo" />
      </div>

      <div className="booking__inner">
        <span className="section-eyebrow">Free Consultation</span>
        <h1 className="booking__title">Book Your Consultation</h1>
        <Divider />
        <p className="booking__subtitle">
          Fill in the details below and we will get back to you within 1 hour.
          Your first consultation is completely free.
        </p>

        <form className="booking__form" onSubmit={handleSubmit} noValidate>

          {/* Row 1 — Name + Email */}
          <div className="booking__row">
            <div className="booking__field">
              <label className="booking__label" htmlFor="fullName">
                Full Name <span className="booking__req">*</span>
              </label>
              <input
                id="fullName" name="fullName" type="text"
                className={`booking__input${errors.fullName ? " booking__input--error" : ""}`}
                placeholder="e.g. Amaka Okonkwo"
                value={form.fullName} onChange={handleChange}
              />
              {errors.fullName && <p className="booking__error">{errors.fullName}</p>}
            </div>

            <div className="booking__field">
              <label className="booking__label" htmlFor="email">
                Email Address <span className="booking__req">*</span>
              </label>
              <input
                id="email" name="email" type="email"
                className={`booking__input${errors.email ? " booking__input--error" : ""}`}
                placeholder="e.g. amaka@gmail.com"
                value={form.email} onChange={handleChange}
              />
              {errors.email && <p className="booking__error">{errors.email}</p>}
            </div>
          </div>

          {/* Row 2 — Phone + Event Date */}
          <div className="booking__row">
            <div className="booking__field">
              <label className="booking__label" htmlFor="phone">
                Phone Number <span className="booking__req">*</span>
              </label>
              <input
                id="phone" name="phone" type="tel"
                className={`booking__input${errors.phone ? " booking__input--error" : ""}`}
                placeholder="e.g. +234 801 234 5678"
                value={form.phone} onChange={handleChange}
              />
              {errors.phone && <p className="booking__error">{errors.phone}</p>}
            </div>

            <div className="booking__field">
              <label className="booking__label" htmlFor="eventDate">
                Event Date <span className="booking__optional">(optional)</span>
              </label>
              <input
                id="eventDate" name="eventDate" type="date"
                className="booking__input"
                value={form.eventDate} onChange={handleChange}
              />
            </div>
          </div>

          {/* Row 3 — Service + Tier */}
          <div className="booking__row">
            <div className="booking__field">
              <label className="booking__label" htmlFor="service">
                Type of Event / Service <span className="booking__req">*</span>
              </label>
              <select
                id="service" name="service"
                className={`booking__select${errors.service ? " booking__input--error" : ""}`}
                value={form.service} onChange={handleChange}
              >
                <option value="">— Select a service —</option>
                {SERVICES.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
              {errors.service && <p className="booking__error">{errors.service}</p>}
            </div>

            <div className="booking__field">
              <label className="booking__label" htmlFor="tier">
                Package Tier <span className="booking__req">*</span>
              </label>
              <select
                id="tier" name="tier"
                className={`booking__select${errors.tier ? " booking__input--error" : ""}`}
                value={form.tier} onChange={handleChange}
              >
                <option value="">— Select a tier —</option>
                {TIERS.map(t => <option key={t.value} value={t.value}>{t.label}</option>)}
              </select>
              {errors.tier && <p className="booking__error">{errors.tier}</p>}
            </div>
          </div>

          {/* Row 4 — Guest Count + Location */}
          <div className="booking__row">
            <div className="booking__field">
              <label className="booking__label" htmlFor="guestCount">
                Expected Guest Count <span className="booking__optional">(optional)</span>
              </label>
              <input
                id="guestCount" name="guestCount" type="number" min="1"
                className="booking__input"
                placeholder="e.g. 150"
                value={form.guestCount} onChange={handleChange}
              />
            </div>

            <div className="booking__field">
              <label className="booking__label" htmlFor="location">
                Event Location / State <span className="booking__optional">(optional)</span>
              </label>
              <input
                id="location" name="location" type="text"
                className="booking__input"
                placeholder="e.g. Abuja, FCT"
                value={form.location} onChange={handleChange}
              />
            </div>
          </div>

          {/* Message */}
          <div className="booking__field booking__field--full">
            <label className="booking__label" htmlFor="message">
              Additional Details <span className="booking__optional">(optional)</span>
            </label>
            <textarea
              id="message" name="message" rows={5}
              className="booking__textarea"
              placeholder="Tell us more about your vision, theme preferences, special requests..."
              value={form.message} onChange={handleChange}
            />
          </div>

          {/* Error banner */}
          {status === "error" && (
            <p className="booking__banner booking__banner--error">
              Something went wrong. Please try again or email us directly at
              info@themadeplan.com
            </p>
          )}

          {/* Submit */}
          <div className="booking__submit-row">
            <button
              type="submit"
              className="btn-primary booking__submit"
              disabled={status === "sending"}
            >
              {status === "sending" ? "Sending…" : "Submit Booking Request"}
            </button>
            <p className="booking__note">✦ We respond to every inquiry within 1 hour</p>
          </div>

        </form>
      </div>
    </div>
  );
};

export default BookingPage;