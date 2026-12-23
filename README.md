# Porto — Muhammad Syafwan Nabil

Personal portfolio website. Plain HTML/CSS/JavaScript, no build step.
Live: https://shonabil.github.io/porto/

## Structure

- `index.html` — 3D menu landing (CRT TV profile)
- `home.html` — intro, stats, latest work (lazy-loads the 3D boxes on desktop)
- `about.html`, `projects.html`, `skills.html`, `resume.html`, `contact.html`
- `project/` — one detail page per project (10 projects)
- `lang.js` — EN/ID language toggle, i18n strings, footer, skip link
- `site.css` — shared polish layer: focus states, reduced motion,
  contrast fixes, projects filter, print styles
- `js/boxes3d.js` + `lib/` — enable3d scene used on the home page

## Notes

- All internal links are **relative** on purpose: the site is served from
  the `/porto/` subpath on GitHub Pages, so absolute paths like
  `/projects.html` would 404. The only exception is `404.html`, which uses
  `/porto/...` paths because it can be served at any depth.
- Adding a project: copy a file in `project/`, add a card in
  `projects.html` (with `data-cat="web|mobile|game"`), and add its strings
  to `lang.js` (both `en` and `id`, plus the page title in `PAGES`).
- `images/foto.jpg` is a full-resolution photo (~1.2 MB); compressing it to
  ~800px wide would noticeably speed up the landing page.
