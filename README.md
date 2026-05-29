# Zulfahmi — Technical Lead Portfolio

Welcome to the source code of my personal portfolio and case studies website. This repository is hosted using **GitHub Pages** and is accessible at [zulfahmi22.github.io](https://zulfahmi22.github.io).

## 🚀 Overview

This portfolio serves as a highly performant, ultra-lightweight landing page to showcase my professional background, core skills, and detailed architectural case studies (Enterprise Portfolios). 

Unlike heavy framework-based portfolios, this site is engineered with **Vanilla HTML, CSS, and JavaScript**. This ensures:
- **Zero-Dependency**: No `node_modules` or build steps required.
- **Lightning Fast Load Times**: Maximum SEO score and instant rendering.
- **Glassmorphism Design System**: A premium, modern dark-mode aesthetic utilizing raw CSS variables and dynamic gradients.

## 📂 Project Structure

```text
zulfahmi22.github.io/
│
├── index.html          # Main landing page (Hero, Portfolios list, Contact)
├── icdp.html           # Case Study 1: Intelligence Customer Data Platform
├── coins.html          # Case Study 2: CoIns System
│
├── assets/
│   ├── css/
│   │   └── styles.css  # Global styles, responsive grid, animations
│   │
│   ├── js/
│   │   ├── config.js   # Dynamic configuration (Environment Variables)
│   │   └── script.js   # Interaction logic, scroll observers, dynamic injection
│   │
│   └── images/
│       ├── favicon.png # Custom 'Z' glowing favicon
│       └── profile/    # Profile pictures directory
│
├── .gitignore
└── README.md
```

## 🛠 How to Update Content (For maintainers)

To make content updates seamless without diving deep into HTML code, the platform utilizes a configuration file: `assets/js/config.js`.

**To update personal information:**
1. Open `assets/js/config.js`.
2. Modify the JSON-like `ENV` object (Name, Role, Email, Social Links, WhatsApp Number).
3. The JavaScript engine (`script.js`) will automatically inject these new values into the DOM across all HTML files upon the next reload.

**To change the Profile Picture:**
1. Place the new photo into `assets/images/profile/`.
2. Update the `PROFILE_IMG` variable in `config.js` to match the new file name (e.g., `PROFILE_IMG: "new_photo.jpg"`).
3. The CSS will automatically scale, center, and perfectly circular-crop the image.

## 🎨 Theme & Assets

- **Fonts**: [Google Fonts (Outfit & Inter)](https://fonts.google.com/)
- **Icons**: [Phosphor Icons (CDN)](https://phosphoricons.com/)

---
*Architected and developed by Zulfahmi.*
