# Emery Barame — Portfolio

A responsive, single-page portfolio for **Emery Barame**, a junior software developer graduating from the African Leadership University (ALU) in **2027**.

Built with **React + TypeScript + Vite** and styled with a light white-glass design. It works across phones, tablets and laptops.

## Features

- Sticky glass header with a working mobile menu
- Hero section with an animated profile panel
- About and education sections
- Skills cards for Java, React, DevOps and Python
- Responsive project cards
- Scroll-reveal and hover animations with reduced-motion support
- Footer contact icons for email, Discord, LinkedIn and Stack Overflow
- Generated PDF CV with a **Download CV** button in the hero and footer

## Tech stack

- React 18
- TypeScript
- Vite 8
- Plain CSS with glassmorphism and CSS animations

## Run locally

Node.js **20.19+** or **22.12+** is required. Install it from <https://nodejs.org> if needed.

```bash
cd portifolio
npm install
npm run dev
```

Open the URL Vite prints, usually <http://localhost:5173>.

To create and preview a production build:

```bash
npm run build
npm run preview
```

The deployable files are generated in `dist/`.

### CV PDF

`npm run build` automatically generates `public/Emery-Barame-CV.pdf` from `scripts/generate-cv.mjs`, so the file is copied into `dist/` and the **Download CV** buttons work after deployment. To regenerate it without a full build:

```bash
npm run generate:cv
```

Edit `scripts/generate-cv.mjs` whenever the CV content changes. It is generated from the details supplied by Emery: ALU Bachelor of Software Engineering student (GPA 3.8/4.0), based in Kigali, and experience at Frontier Policlinic and ICP Dev Rwanda Blockchain.

## Customise

Most of the content lives in `src/data.ts`:

- Your contact details are already set: `emerybarame@gmail.com`, Discord `angry_dolphin`, LinkedIn and Stack Overflow.
- Replace the three **sample projects** with real work and add `link` and/or `repo` where available.
- Edit `about`, `headline`, `skills` and `stats` to match your voice.
- The graduation year is set to `2027`.
- To change the hero photo, replace `assests/img.jpg`; Vite imports it directly into the build.

Colours, spacing and responsive breakpoints are in `src/styles.css`. The browser title and search description are in `index.html`.

## Contact

- Email: `emerybarame@gmail.com`
- Discord: `angry_dolphin`
- LinkedIn: <https://www.linkedin.com/in/emery-barame-610297288/>
- Stack Overflow: <https://stackoverflow.com/users/33345222/yankee>

These appear as clickable icons in the footer.

## Deploy

This is a static Vite site, so it can be deployed to Netlify, Vercel, GitHub Pages or any static host:

- Build command: `npm run build`
- Publish directory: `dist`

## Structure

```text
src/
  components/
    About.tsx
    CVButton.tsx  Download CV link used in the hero and footer
    Footer.tsx
    Header.tsx
    Hero.tsx
    Icons.tsx
    Projects.tsx
    SectionHeading.tsx
    Skills.tsx
  data.ts       Editable text, skills, projects and links
  styles.css    Design system and responsive rules
  App.tsx       Page composition and scroll-reveal observer
public/
  Emery-Barame-CV.pdf  Generated downloadable CV
scripts/
  generate-cv.mjs      Source for the PDF CV
```
