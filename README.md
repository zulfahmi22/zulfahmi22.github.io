# Zulfahmi — Technical Lead Portfolio

Personal portfolio and architectural case studies website, hosted on **GitHub Pages** at [zulfahmi22.github.io](https://zulfahmi22.github.io).

## Overview

Built with **Vanilla HTML, CSS, and JavaScript** for zero build steps, fast load times, and an executive **Obsidian & Burnished Brass** design system tailored for hiring managers, HR, and engineering leaders.

## Project Structure

```text
zulfahmi22.github.io/
├── index.html              # Main landing page (Hero, Metrics, 3×2 Case Studies, Experience, Contact)
├── projects/               # Architectural case studies
│   ├── icdp.html           # ICDP (2nd Place, AI Summit 2026)
│   ├── simcore.html        # Simcore (Collection Ecosystem)
│   ├── raas.html           # RAaS (Risk Assessment as a Service)
│   ├── mdm.html            # MDM (7 Go Microservices)
│   ├── deasy.html          # DEASY (Dealer Management System)
│   └── opex.html           # OPEX (Internal Financial System)
├── assets/
│   ├── css/
│   │   └── styles.css      # Responsive design system & dark theme
│   ├── js/
│   │   ├── config.js       # Centralized profile & contact configuration
│   │   └── script.js       # Config injection, mobile menu, scroll reveals, copy-email
│   └── images/
│       ├── favicon.png     # Site favicon
│       └── profile/
│           └── Zul_BW.png  # Executive portrait
├── .gitignore
└── README.md
```

## Updating Personal Information

Edit `assets/js/config.js` to update name, role, profile image, email, LinkedIn, GitHub, and WhatsApp values dynamically on page load. Keep static HTML fallbacks in `index.html` aligned for SEO and social previews.

## Typography & Icons

- **Fonts**: [Plus Jakarta Sans & Fira Code](https://fonts.google.com/)
- **Icons**: [Phosphor Icons](https://phosphoricons.com/)
