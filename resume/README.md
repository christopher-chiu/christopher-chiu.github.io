# Updating the resume

There are **two versions** of the resume, updated separately:

| Version | Source | Shown where |
| --- | --- | --- |
| One-page PDF (for job applications) | `resume/main.tex` (local only — gitignored) | "Download PDF" button → served at `/resume.pdf` |
| Full web resume (everything, untrimmed) | `src/data/resume.ts` | The `/resume` page |

## 1. Update the PDF

1. Edit `resume/main.tex` (this folder). It is **gitignored on purpose** — the
   repo is public and the tex contains a phone number, so it never gets pushed.
   Keep your own backup of it (it won't be on GitHub).
2. Compile it:
   - **Overleaf**: paste/upload `main.tex`, then download the PDF, or
   - **Locally**: `latexmk -pdf main.tex` (build artifacts here are gitignored).
     - Install BasicTeX if needed. `brew install --cask basictex`
     - Install the extra packages. `sudo tlmgr update --self && sudo tlmgr install latexmk titlesec marvosym enumitem preprint`
3. Save the result as **`public/resume.pdf`** (overwrite the old one).
   The PDF *is* public once pushed — export a version without your phone number
   for the website if you'd rather not expose it there either.

## 2. Update the website resume

Edit **`src/data/resume.ts`** — plain TypeScript data, no JSX needed:

- `experience` — full-time roles (StackAdapt, Square)
- `internships` — internships & early career
- `highlights` on each entry — the skill pills shown under a role
- `skills` — the Technical Skills section
- `resumeProjects`, `awards`, `education`, `contact` — the rest of the page

Keep this file in sync with `main.tex` when things change. This version is the
*full* history — nothing gets trimmed to fit one page.

## Related content files (rest of the site)

- `src/data/projects.ts` — Projects page cards
- `src/data/dataviz.ts` — Data Viz page (Tableau embeds, awards, collaborators)
- `src/data/art.ts` — Art gallery (drop images in `public/art/`, list them here)

## 3. Publish

1. Commit and push your changes to `main`.
2. Deployment is **manual**: go to the repo's **Actions** tab → **Build and
   deploy to GitHub Pages** → **Run workflow**. It builds `dist/` (including
   `public/resume.pdf`) and deploys; the site updates a minute or two later.

Pushing alone does **not** deploy — nothing goes live until you click "Run
workflow." That's intentional, so you can push work in progress safely.
