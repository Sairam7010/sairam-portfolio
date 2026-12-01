# Sairam R — Data Scientist Portfolio
React + Vite + Tailwind CSS + Framer Motion + Lucide.

## Run locally
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in /dist
```

## Edit content
- `src/data/profile.js` — personal info, links, education, roadmap
- `src/data/skills.js` — skills (`used` = in projects, `learning` = in progress)
- `src/data/projects.js` — set `repo` (GitHub URL) and `live` (shows Live Demo button only when filled)
- Add your resume as `public/resume.pdf` (Download Resume buttons point to it)

## Contact form
No backend is connected. Submitting opens the visitor's email app with a pre-filled message. For direct delivery, integrate EmailJS or Formspree in `src/components/Contact.jsx`.

## Deploy
**Vercel:** push to GitHub → vercel.com → Import repo → framework "Vite" → Deploy.
**Netlify:** push to GitHub → Add new site → build command `npm run build`, publish directory `dist`.
