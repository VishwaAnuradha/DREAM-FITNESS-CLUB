# TITAN GYM - Frontend (React + JSX + Tailwind CSS)

A dark, modern gym web application built with **React**, **JSX**, **Vite**, and **Tailwind CSS** featuring a violet/neon purple theme (`#0d0714` background, `#a855f7` accent).

## Directory Structure

```text
frontend/
├── index.html                           # Vite HTML entry
├── package.json                         # Scripts & dependencies
├── postcss.config.js                    # PostCSS configuration
├── tailwind.config.js                   # Tailwind theme tokens
├── vite.config.js                       # Vite + React plugin config
└── src/
    ├── components/
    │   ├── layout/
    │   │   ├── Navbar.jsx               # Floating capsule pill navbar
    │   │   └── Footer.jsx               # Footer & social links
    │   ├── sections/
    │   │   ├── HeroSection.jsx          # Hero headline, CTAs, stats & highlights
    │   │   ├── AboutSection.jsx         # Training methodology cards
    │   │   ├── BmiCalculator.jsx        # Interactive Metric/Imperial BMI calculator
    │   │   └── ContactSection.jsx       # VIP pass claim form
    │   └── ui/
    │       ├── TrialModal.jsx           # Free Trial modal
    │       └── Toast.jsx                # Toast feedback notification
    ├── pages/
    │   └── HomePage.jsx                 # Main landing page composing sections
    ├── styles/
    │   └── index.css                    # Tailwind directives & custom neon utilities
    ├── utils/
    │   └── bmiCalculations.js           # Pure BMI math, unit conversions & prescriptions
    ├── App.jsx                          # Root application state & layout
    └── main.jsx                         # React root mount
```

## Getting Started

```bash
cd frontend
npm install
npm run dev
```

To create a production build:

```bash
npm run build
```
