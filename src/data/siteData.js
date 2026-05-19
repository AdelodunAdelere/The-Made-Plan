// ─── Services ────────────────────────────────────────────────────────
export const SERVICES = [
  {
    icon: '💍',
    title: 'Wedding Planning',
    desc: 'From intimate ceremonies to grand celebrations — full-service coordination, custom theme design, and flawless day-of execution.',
  },
  {
    icon: '⛪',
    title: 'Church & Religious Events',
    desc: 'Conventions, crusades, anniversaries, and faith community gatherings managed with reverence, precision, and excellence.',
  },
  {
    icon: '🏢',
    title: 'Corporate Events',
    desc: 'Conferences, product launches, team events, and corporate galas delivered to the highest professional standard.',
  },
  {
    icon: '🎂',
    title: 'Birthdays & Milestones',
    desc: 'Memorable celebrations for every milestone — birthdays, graduations, christenings, and life achievements.',
  },
  {
    icon: '🕊',
    title: 'Burial & Memorial Services',
    desc: 'Dignified, beautifully organised memorial events that honour and celebrate precious lives with grace.',
  },
  {
    icon: '💐',
    title: 'Proposal Planning',
    desc: 'Bespoke romantic proposal experiences, fully decorated and perfectly curated to your unique love story.',
  },
  {
    icon: '🏡',
    title: 'Interior Decoration',
    desc: 'Event and space décor design — from concept and mood boards to full setup, teardown, and floral styling.',
  },
  {
    icon: '🎓',
    title: 'School & Graduation Events',
    desc: 'Graduation ceremonies, speech days, and academic celebrations executed with pride and distinction.',
  },
];

// ─── Packages ─────────────────────────────────────────────────────────
export const PACKAGES = [
  {
    tier: 'Tier 1',
    name: 'The Essentials',
    price: '₦50,000 – ₦300,000',
    ideal: 'Young couples, community groups, first-time clients',
    featured: false,
    features: [
      'Event concept & basic timeline',
      'Venue sourcing & vendor recommendations',
      'Day-of coordination (up to 8 hours)',
      'Basic décor setup & teardown supervision',
      '1 planning consultation session',
      'WhatsApp-based client communication',
    ],
  },
  {
    tier: 'Tier 2',
    name: 'The Signature',
    price: '₦300,000 – ₦1,200,000',
    ideal: 'Middle-class families, churches, businesses, professionals',
    featured: true,
    features: [
      'Full event planning from brief to execution',
      'Custom theme design & mood board',
      'Vendor management (catering, photography, DJ/MC)',
      'Budget tracking & cost optimisation',
      'Full décor setup + floral arrangements',
      '3 planning meetings + unlimited messaging',
      'Event day team (planner + 1–2 assistants)',
      'Post-event report & photo documentation',
    ],
  },
  {
    tier: 'Tier 3',
    name: 'The Grand Plan',
    price: '₦1,200,000 – ₦5,000,000+',
    ideal: 'High-net-worth individuals, corporations, luxury weddings',
    featured: false,
    features: [
      'Bespoke full-service event production',
      'Custom interior + exterior décor design',
      'Luxury vendor network (top photographers, chefs, AV)',
      'Multiple venue walkthroughs + rehearsals',
      'Dedicated senior event director',
      'Full team on event day (5–10 staff)',
      'Live event management & crisis handling',
      'Media coverage coordination',
      'Post-event highlight reel coordination',
    ],
  },
];

// ─── Process Steps ─────────────────────────────────────────────────────
export const PROCESS_STEPS = [
  { num: '01', title: 'Inquiry',        desc: 'Contact us via WhatsApp, Instagram DM, or website. Auto-reply confirms receipt within 1 hour.' },
  { num: '02', title: 'Consultation',   desc: 'Free 30-minute call or meeting to understand your brief, budget, and vision.' },
  { num: '03', title: 'Proposal',       desc: 'Customised written proposal delivered within 24–48 hours with package options and pricing.' },
  { num: '04', title: 'Contract',       desc: 'Signed contract + 50% deposit before work begins. Balance due 2 weeks before event.' },
  { num: '05', title: 'Planning',       desc: 'Vendor sourcing, timeline creation, venue booking, and décor planning begins immediately.' },
  { num: '06', title: 'Pre-Event',      desc: 'Final walkthrough 1 week before event. All vendors, logistics, and timeline confirmed.' },
  { num: '07', title: 'Execution',      desc: 'Full team on-ground. Event director manages every detail. Problems resolved invisibly.' },
  { num: '08', title: 'After-Care',     desc: 'Client debrief, photo delivery, Google review request, and referral programme invite.' },
];

// ─── Geographic States ─────────────────────────────────────────────────
export const STATES = [
  { city: 'Abuja (FCT)', caption: 'Headquarters', desc: 'Corporate events, weddings & church gatherings', priority: true },
  { city: 'Lagos',        caption: 'Phase 1 Entry', desc: "Nigeria's largest events market",              priority: true },
  { city: 'Edo State',    caption: 'Benin City',    desc: 'Pentecostal church events & cultural burials', priority: false },
  { city: 'Delta State',  caption: 'Asaba & Warri', desc: 'Oil-belt weddings, burials & corporate events',priority: false },
  { city: 'Kogi State',   caption: 'Lokoja',        desc: 'Central Nigeria hub — growing middle-class',   priority: false },
];

// ─── Stats ─────────────────────────────────────────────────────────────
export const STATS = [
  { num: '7+',    label: 'Service Lines' },
  { num: '5',     label: 'States at Launch' },
  { num: '₦29M+', label: 'Year 1 Revenue Target' },
  { num: '2025',  label: 'Year of Incorporation' },
];

// ─── Core Values ───────────────────────────────────────────────────────
export const VALUES = [
  'Excellence',
  'Integrity',
  'Faith & Purpose',
  'Creativity',
  'Client-First',
  'Growth Mindset',
];
