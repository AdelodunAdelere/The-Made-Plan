# The Made Plan Limited — Website

**"Where Every Detail Is Made Perfect"**

A React website for The Made Plan Limited, a full-service event planning and interior decoration company based in Abuja, FCT, Nigeria.

---

## Project Structure

```
themadeplan/
├── index.html                    ← HTML entry point
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx                  ← React root mount
    ├── App.jsx                   ← Root component — assembles all sections
    ├── assets/
    │   └── logo.js               ← Brand logo (base64 data URI export)
    ├── styles/
    │   ├── global.css            ← Reset, base styles, shared utilities
    │   ├── brand.js              ← Colour & font token constants
    │   ├── Navbar.css
    │   ├── Hero.css
    │   ├── Stats.css
    │   ├── About.css
    │   ├── Services.css
    │   ├── Packages.css
    │   ├── Process.css
    │   ├── Geographic.css
    │   ├── Contact.css
    │   └── Footer.css
    └── components/
        ├── Divider.jsx           ← Shared decorative divider
        ├── Navbar.jsx            ← Fixed navigation with mobile hamburger
        ├── Hero.jsx              ← Full-screen hero section
        ├── Stats.jsx             ← 4-column stat bar
        ├── About.jsx             ← Company overview, values, mission
        ├── Services.jsx          ← 8-service grid
        ├── Packages.jsx          ← 3-tier pricing cards
        ├── Process.jsx           ← 8-step client journey grid
        ├── Geographic.jsx        ← 5-state coverage cards
        ├── Contact.jsx           ← Contact details + CTA
        └── Footer.jsx            ← Footer with logo and copy
```

---

## Getting Started

### Prerequisites
- Node.js 18+ and npm

### Install & Run

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

---

## Swapping the Logo

The logo is embedded as a base64 data URI in `src/assets/logo.js`.

To replace it:
1. Convert your new logo image to base64:
   ```bash
   base64 -w 0 your-logo.jpg
   ```
2. Open `src/assets/logo.js` and replace the string after `"data:image/jpeg;base64,"` with your new base64 output.
3. If using a PNG, change `jpeg` to `png`.

---

## Brand Colours

| Token         | Hex       | Usage                         |
|---------------|-----------|-------------------------------|
| Crimson Dark  | `#4A0A15` | Hero bg, headings, dark cards |
| Crimson       | `#6B1020` | Accents, CTA buttons, borders |
| Gold          | `#C9A96E` | Decorative accents, highlights|
| Cream         | `#FAF6F0` | Page background               |
| Off-white     | `#F5EFE6` | Alternate section bg          |

---

## Contact

**The Made Plan Limited**  
Abuja, FCT, Nigeria  
info@themadeplan.com  
www.themadeplan.com  
@TheMadePlanLtd on Instagram · Facebook · TikTok
