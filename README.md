# Personal Developer Portfolio

A responsive, multi-page **personal portfolio website** built with:

- **HTML5** (semantic layout landmarks)
- **CSS3** (custom animations, design tokens, print styles)
- **JavaScript (ES6+)**
- **React.js** (Vite)
- **React Router** (`react-router-dom` multi-page + dynamic case study routes)
- **Tailwind CSS** (v4 with `@tailwindcss/vite` + soft light/dark mode)
- **Lucide React** (crisp UI & navigation icons)

---

## Pages & Routes

| Route | Page | Highlights |
| :--- | :--- | :--- |
| `/` | **Home** | Hero intro, profile snapshot card, core pillars, featured projects, CTA |
| `/about` | **About** | Bio, profile card, internship timeline, education, print-resume view |
| `/projects` | **Projects** | Category filter pills, live search, featured project cards |
| `/projects/:slug` | **Project Detail** | Dynamic case study (challenge, approach, highlights, tech stack, prev/next) |
| `/skills` | **Skills** | Grouped skill cards with visual progress bars & engineering habits |
| `/contact` | **Contact** | One-click copy email, social links, validated contact form |
| `*` | **404** | Custom not-found route |

---

## Easy Customization (1 File)

Update **`src/data/portfolioData.js`** to change everything across the website in one place:

- `PROFILE` — name, handle, role, location, availability badge, email, GitHub/LinkedIn links, bio
- `PROJECTS` — add, edit, or swap project cards and live demo/GitHub URLs
- `SKILL_GROUPS` — adjust skills and proficiency percentages
- `EXPERIENCE_TIMELINE` & `EDUCATION` — internship, degree, college, and graduation details

---

## Run Locally

```bash
git clone https://github.com/your-username/personal-portfolio.git
cd personal-portfolio
npm install
npm run dev
```

Open **`http://localhost:5174`** in your browser *(uses default port `5174` configured in `vite.config.js`)*.

### Production Build

```bash
npm run build
```

Deploy the generated `dist/` folder directly to **Vercel** or **Netlify**.
*(For React Router on Netlify, add a `_redirects` file in `public/` containing `/* /index.html 200`.)*

---

## Wiring the Contact Form Live

The form in `src/pages/Contact.jsx` currently validates client-side and shows a confirmation state. To receive real emails, connect `handleSubmit` to **Formspree**, **EmailJS**, or your own **Express/Nodemailer** endpoint.
