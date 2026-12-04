# George Mwangi — Portfolio

My personal portfolio site: a single-page overview of my work as a full-stack software engineer building digital banking, Banking-as-a-Service and mobile products.

**Live:** [georgemwangi.netlify.app](https://georgemwangi.netlify.app/)

## Tech stack

- [React 18](https://react.dev/) (Create React App)
- [Tailwind CSS 3](https://tailwindcss.com/) for all styling, with a custom dark indigo / violet theme
- Inter and JetBrains Mono from Google Fonts
- Inline SVG icons and a small `IntersectionObserver` component for scroll-in animations, with no UI or animation libraries
- Hosted on [Netlify](https://www.netlify.com/)

## What's on the page

| Section | Contents |
|---|---|
| **Hero** | Name, tagline, availability, social links and a code-card summary |
| **About** | Short bio, education, headline stats and an illustrated mobile-banking graphic |
| **Experience** | Timeline of roles with achievements and tech used |
| **Systems I've built** | Professional work (proprietary, so described rather than linked) |
| **Skills** | Grouped by languages, frontend, mobile, backend, databases, cloud and practices |
| **Side projects** | Personal projects with screenshots, live demos and source links |
| **Contact** | Email and LinkedIn |

The layout is responsive, with a mobile menu, keyboard focus styles and reduced-motion support.

## Project structure

```
public/
  images/            Project screenshots
  index.html         Page shell, metadata and fonts
src/
  data/profile.js    All site content (edit this to update the portfolio)
  components/        One component per section, plus shared pieces
    Navbar.jsx  Hero.jsx  About.jsx  AppGraphic.jsx  Experience.jsx
    Work.jsx  Skills.jsx  Projects.jsx  Contact.jsx  Footer.jsx
    Section.jsx  Reveal.jsx  Socials.jsx  Icons.jsx
  App.js             Puts the sections together
  index.css          Tailwind layers and shared component classes
tailwind.config.js   Theme colours and fonts
```

## Getting started

Requires Node.js 18 or newer (tested on Node 24).

```bash
npm install
npm start
```

The site runs at [http://localhost:3000](http://localhost:3000) and reloads as you edit.

## Updating the content

Almost everything you see is in **`src/data/profile.js`**:

- `profile`: name, tagline, email and social links
- `about` and `stats`: the About section
- `experience`: jobs, with `points` (bullets) and `tech` (tags)
- `work`: professional systems; set `featured: true` to make one card larger
- `skills`: skill groups
- `projects`: side projects; put the screenshot in `public/images/` and reference it as `/images/<file>`

## Building and deploying

```bash
npm run build
```

This creates a production build in `build/`. The build passes with `CI=true`, so warnings don't break Netlify deploys.

Netlify settings when the repository is linked:

| Setting | Value |
|---|---|
| Branch | `main` |
| Build command | `npm run build` |
| Publish directory | `build` |

Every push to `main` then deploys automatically.

## Contact

- LinkedIn: [george-mwangi-47057215b](https://www.linkedin.com/in/george-mwangi-47057215b/)
- GitHub: [@georgemwangi118](https://github.com/georgemwangi118)
- X: [@georges_code](https://x.com/georges_code)
