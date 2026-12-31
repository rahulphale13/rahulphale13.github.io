# Ram Prakash Phale — Personal Portfolio

A fast, responsive, dark-themed portfolio website built with plain
**HTML, CSS and vanilla JavaScript**. No frameworks, no backend and no paid
services, so it runs anywhere static files can be served — including GitHub Pages.

Live address (after deployment): <https://rahulphale13.github.io/>

---

## Sections on the site

| Section | What it shows |
|---|---|
| Hero | Name, headline, intro, photo placeholder, buttons and social links |
| About | Educational background and interests (no invented achievements) |
| Skills | Technologies grouped by category, as badges |
| Projects | Project cards with status pills, stack badges and links |
| Education | Degree, college, current year and location |
| Currently Exploring | Active learning interests |
| Contact | Email, GitHub, LinkedIn and Instagram with working buttons |

---

## Folder structure

```
(index at repository root — required by GitHub Pages)
├── index.html                  # all page content and structure
├── style.css                   # the entire design system
├── script.js                   # editable data + page behaviour
├── README.md                   # this file
├── .gitignore
└── assets/
    ├── images/
    │   ├── profile-placeholder.png   # shown until a real photo exists
    │   └── profile.jpg               # ADD YOUR PHOTO HERE (see below)
    ├── icons/
    │   └── favicon.svg               # site icon placeholder
    └── resume/
        └── resume.pdf                 # ADD YOUR RESUME HERE (see below)
```

---

## How to update your content

### 1. Replace your profile photo

1. Choose a clear, front-facing photo. Square (1:1) works best.
2. Rename the file to exactly `profile.jpg`.
3. Put it in `assets/images/`.
4. Reload the site. Nothing else to change — the page looks for
   `assets/images/profile.jpg` first and falls back to the placeholder
   automatically.

### 2. Add your resume

1. Export your resume as PDF.
2. Rename it to exactly `resume.pdf`.
3. Put it in `assets/resume/`.
4. Reload the site. The footer button changes itself from
   “Resume (coming soon)” to a working “Download Resume” link.

### 3. Update projects

Open `script.js` and edit the `PROJECTS` list near the top:

```js
{
  name: "Drushtant",
  description: "One or two sentences about the project.",
  stack: ["HTML", "CSS", "JavaScript"],
  status: "In Progress",          // or "Completed"
  repoUrl: "https://github.com/rahulphale13/drushtant",
  liveUrl: "#",                   // "#" hides the button until you have a demo
}
```

Rules the page follows automatically:

- `status: "Completed"` shows a green pill; anything else shows an amber
  “In Progress” pill. Never mark a project Completed before it truly is.
- Any link left as `"#"` is hidden, so the card never shows a dead button.
- Add a new project by copying one block and changing the values.

### 4. Update skills

Still in `script.js`, edit the `SKILLS` object:

```js
const SKILLS = {
  Programming: ["Java", "Python", "JavaScript"],
  Frontend:    ["HTML", "CSS"],
  Tools:       ["Git", "GitHub"],
  Database:    ["SQLite"],
};
```

Add a technology inside any list, or add a whole new category line such as
`"AI / ML": ["NumPy"],` — a new card appears on the page.

### 5. Update learning topics

Edit the `LEARNING` list in `script.js` the same way.

---

## Deploy free on GitHub Pages

1. Create a GitHub repository named exactly
   **`rahulphale13.github.io`** (your username + `.github.io`).
   Leave it public; do not add a README from the website form.
2. Put these files at the **repository root** — the structure must match the
   tree above, with `index.html` at the top level.
3. Push the code, for example from this folder:

   ```bash
   git init
   git add .
   git commit -m "Add portfolio website"
   git branch -M main
   git remote add origin https://github.com/rahulphale13/rahulphale13.github.io.git
   git push -u origin main
   ```

4. On GitHub, open the repository → **Settings** → **Pages**.
5. Under *Build and deployment*, set **Source** to **Deploy from a branch**,
   branch **main**, folder **/(root)**, then Save.
6. Wait one or two minutes and open
   **https://rahulphale13.github.io/**

Notes:

- There are no secret keys and no backend, so nothing extra to configure.
- Every future `git push` to `main` republishes the site automatically.
- If you later rename the repository, the site address changes too.

---

## Tech stack

- HTML5 (semantic, accessible markup)
- CSS3 (custom properties, grid/flex layouts, reduced-motion support)
- Vanilla JavaScript (rendering from data lists, IntersectionObserver)
- Fonts: Sora + Inter via Google Fonts, with system-font fallbacks

## Customizing the look

All colors, radius sizes and fonts live in the `:root` block at the top of
`style.css`. Change a value there and the whole site follows.
