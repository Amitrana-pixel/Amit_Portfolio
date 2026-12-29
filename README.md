# Amit Kumar — AI & Data Engineer Portfolio (React + TypeScript + Tailwind CSS)

A clean, easy-to-edit **React + TypeScript + Tailwind CSS + Framer Motion** portfolio. No messy base64 image text anywhere!

## Folder Structure

```text
amit-kumar-portfolio-react/
├── public/
│   └── images/                  <-- Replace any image here directly!
│       ├── profile.jpg          <-- Your profile photo
│       ├── tubetalk-ai.png
│       ├── researchmind.png
│       ├── studybuddy.png
│       ├── next-word.png
│       └── emotion-detector.png
├── src/
│   ├── data/
│   │   └── portfolio.ts         <-- EDIT ALL TEXT, LINKS, PROJECTS & CERTS HERE
│   ├── components/
│   │   ├── Navbar.tsx
│   │   ├── Hero.tsx
│   │   ├── NeuralSphere.tsx
│   │   ├── About.tsx
│   │   ├── Capabilities.tsx
│   │   ├── Skills.tsx
│   │   ├── Projects.tsx
│   │   ├── ProjectModal.tsx
│   │   ├── Experience.tsx
│   │   ├── Education.tsx
│   │   ├── Certifications.tsx
│   │   ├── Contact.tsx
│   │   ├── ResumeModal.tsx
│   │   └── Footer.tsx
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── package.json
├── tailwind.config.js
└── vite.config.ts
```

## How to Run Locally

```bash
npm install
npm run dev
```

## How to Edit Your Text & Images

1. **Change your photo:** Simply replace `public/images/profile.jpg` with any new photo using the same filename.
2. **Change project images:** Replace the `.png` files in `public/images/`.
3. **Change ANY text, link, skill, internship, or certification:** Open `src/data/portfolio.ts` and edit the plain English values inside `PORTFOLIO_DATA`.
