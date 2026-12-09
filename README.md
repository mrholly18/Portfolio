# Allan Cabase — Personal Portfolio

A simple, responsive personal portfolio for **Allan McCarl E. Cabase**, built with Next.js and ready for Vercel.

The site is a single page with Home, About, Skills, Projects, Resume, and Contact sections. It uses a Luminous Blue visual theme, lightweight scroll animations, a mobile navigation menu, project detail modals, image previews, and a back-to-top button.

---

## Tech stack

- **Next.js 15** (App Router)
- **React 19**
- Plain CSS in `app/globals.css` (no CSS framework)
- **next/font** for locally optimized Google fonts
- No backend, database, environment variables, or API keys required

---

## Run locally

1. Install **Node.js 18.18 or newer**.
2. Open a terminal in this folder.
3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open <http://localhost:3000>.

To test the production build:

```bash
npm run build
npm start
```

---

## Project structure

```text
app/
  layout.js        Page metadata, fonts, skip link
  page.js          Page sections and layout
  globals.css      Theme, layout, animations, responsive rules
  icon.svg         Favicon
  robots.js        robots.txt
  sitemap.js       sitemap.xml
lib/
  site.js          Site URL used by metadata, robots, and sitemap
components/
  Navbar.js        Sticky navigation, active section, mobile menu, scroll progress
  Projects.js      Project cards, detail modal, image lightbox
  ContactCard.js   Contact details and copy-email button
  Reveal.js        Fade-in / slide-up scroll animation
  BackToTop.js     Back-to-top button
  Icons.js         Inline SVG icon set
data/
  content.js       All portfolio content (edit this file)
public/
  profile.jpg
  Allan-Cabase-Resume.pdf
  og.jpg
  apple-icon.png
  projects/
    sipat-dashboard.webp
    sipat-feed.webp
    sipat-map.webp
    sipat-home.webp
    aj-tubs-home.webp
```

---

## Update the content

Almost everything is in **`data/content.js`**. You do not need to touch the design files for normal updates.

### Add a new project

Copy an existing object in the `projects` array and edit it:

```js
{
  id: "my-new-project",
  name: "My New Project",
  category: "Academic Project",
  type: "Web Development Project",
  summary: "A short description shown on the card.",
  purpose: "Why the project exists.",
  role: "Front-End Developer",
  contribution: "What you personally worked on.",
  tech: ["HTML", "CSS", "JavaScript"],
  features: ["Feature one", "Feature two"],
  images: [
    {
      src: "/projects/my-project.webp",
      alt: "Description of the screenshot",
      caption: "Homepage",
      width: 1600,
      height: 900,
    },
  ],
  cover: "/projects/my-project.webp",
  coverAlt: "My New Project homepage",
  link: { label: "Visit Live Site", url: "https://example.com", icon: "external" },
  featured: false,
}
```

Put the image in `public/projects/`. Use **WebP or JPG**, around **1600 px wide**, to keep the site fast.

- `featured: true` makes the project a full-width card. Use it for one main project.
- Leave `images: []` if you do not have screenshots. The card still works.
- For a text-only cover, add `coverStyle: "court"` instead of `cover` (see CourtReady).

### Update skills

Edit the `skills` array. Each group has a title, icon name, and a list of items:

```js
{
  group: "Programming Languages",
  icon: "code",
  items: ["HTML/CSS", "JavaScript"],
}
```

Available icon names are defined in `components/Icons.js` (`code`, `layout`, `database`, `tools`, `palette`, `sparkles`, `users`).

### Add experience, certifications, or achievements

The arrays are already in `data/content.js` and are hidden while empty:

```js
export const experience = [
  { role: "Intern", org: "Company Name", period: "2026", details: ["Task one"] },
];

export const certifications = [
  { name: "Certificate Name", issuer: "Issuer", year: "2026" },
];

export const achievements = [
  { title: "Award Name", detail: "Short description" },
];
```

The Resume section automatically shows them once they contain items.

### Update the resume, photo, and contact details

- **Resume PDF:** replace `public/Allan-Cabase-Resume.pdf` and keep the same filename. Or change `profile.resume` in `data/content.js`.
- **Profile photo:** replace `public/profile.jpg` (portrait crop works best) and keep the same filename.
- **Email, phone, location, title, intro:** edit the `profile` object at the top of `data/content.js`.
- **Social links:** no LinkedIn or GitHub profile was provided, so none is shown. To add one, add it to the Contact section in `app/page.js` and follow the existing `contact-item` markup.

### Update the favicon and social preview

- Favicon: `app/icon.svg` (and `public/apple-icon.png` for Apple devices).
- Social sharing image: replace `public/og.jpg` (1200 × 630 recommended).

---

## Deploy to GitHub and Vercel

### 1. Push the project to GitHub

```bash
git init
git add .
git commit -m "Initial portfolio"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO.git
git push -u origin main
```

### 2. Import the repository in Vercel

1. Go to <https://vercel.com/new>.
2. Select the GitHub repository.
3. Keep the detected settings:
   - **Framework preset:** Next.js
   - **Build command:** `next build`
   - **Output directory:** leave empty (Next.js default)
4. Click **Deploy**.

No environment variables are required.

### 3. Set your public site URL (recommended)

To make canonical links and social previews use your real domain, add an environment variable in Vercel:

| Name | Value |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | `https://your-domain.vercel.app` |

Redeploy after adding it. This variable is optional; the site builds without it.

### 4. Automatic deployments

Once the repository is connected, every push to `main` triggers a new production deployment, and pull requests get preview deployments automatically.

---

## Production checklist

- [ ] Replace the resume PDF with the latest version.
- [ ] Replace the profile photo if needed.
- [ ] Add or update projects in `data/content.js`.
- [ ] Confirm screenshots are in `public/projects/`.
- [ ] Run `npm run build` locally.
- [ ] Add `NEXT_PUBLIC_SITE_URL` in Vercel.
- [ ] Test the site on mobile at 360 px, 390 px, 768 px, and desktop.
- [ ] Test navigation, project modals, image previews, and resume download.

---

## Notes

- All content is based on Allan's resume and academic project materials. No employment history, certifications, social profiles, or achievements were invented.
- The site is fully static/SSR on Vercel; there is no backend or private credential in the repository.
- If you add a contact form later, use a serverless form service or an API route and keep keys in Vercel environment variables — never in `data/content.js`.
