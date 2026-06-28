# TechEdu Institute Website

A modern educational institute website built with React + Vite + Tailwind CSS.

## Tech Stack
- **Frontend:** React 18 + React Router DOM v6
- **Build Tool:** Vite 5
- **Styling:** Tailwind CSS + Framer Motion
- **Icons:** Lucide React

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

## Production Build

```bash
npm run build
npm run preview
```

## Deployment (Netlify)

This project is configured for Netlify deployment.
See DEPLOY_INSTRUCTIONS.md for the full step-by-step guide.

## Project Structure

```
src/
  components/
    Navbar.jsx
    Footer.jsx
    CourseCard.jsx
    TestimonialCard.jsx
  pages/
    Home.jsx
    Courses.jsx
    Contact.jsx
  App.jsx
  main.jsx
  index.css
public/
  _redirects        ← Netlify SPA routing fix
netlify.toml        ← Netlify build config
```
