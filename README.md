# SamX Papers
Independent static PYQ library. No build step, paid API or backend required.

## Run
Open the folder in VS Code and use Live Server on index.html, or run `python -m http.server 8000` here. Public data needs HTTP to load library.json. Owner editor: `http://localhost:8000/?owner=1#studio` (use your actual port).

## Add papers and dates
1. Studio > Blank paper or 75-mark starter. The starter is only a skeleton; edit all marks, labels, and sections. It does not infer choice rules from the PDF.
2. Add questions / parts. Turn on OR with previous question or part as needed. Use marks as printed; the app does not guess totals. Add diagrams (up to 1 MB each) and plain-text or Unicode equations.
3. Save draft or save to library. The latter changes your local library, not the deployed file.
4. Manage datesheet: add subject, branch, semester, date/time and official PDF link. No exam dates are prefilled.
5. Download library.json from Studio. Replace the repository's library.json and push. Students will see the published file when they reload. Back up frequently, especially with diagrams; browser storage is limited.
6. Import a previously exported library.json to edit it. Import replaces the local copy, so export first if needed.

## Deploy free
Create a separate GitHub repository and upload index.html, library.json, and optionally README.md. Import the repository into Vercel as an Other/static project (no build command), or enable GitHub Pages from the main branch/root. Public URL has no `?owner=1` query. Editor link: `YOUR_URL/?owner=1#studio`.

## Integrate into SamXStudy
Replace YOUR_PYQ_URL with the actual deployed URL and add to the existing home card or PYQ tab:

```html
<a class="card" href="YOUR_PYQ_URL/#papers">PYQ Library →</a>
<a class="card" href="YOUR_PYQ_URL/#dates">Datesheet →</a>
```

A normal link is recommended over an iframe for mobile navigation. A link back to https://samxstudy.vercel.app/ is already built in. No existing app files are modified.

## Limitations
Owner mode is a local UI toggle, not authentication. Anyone who knows the URL can edit their own browser copy, but only people with repository/deployment access can publish. Bookmarks, drafts and focus timer are local; no cross-device sync. Patrick Hand and Nunito use Google Fonts with fallbacks. Equations are plain text/Unicode, not LaTeX rendering. Images are embedded in library.json; compress diagrams to avoid storage limits. The site is an unofficial student resource. Publish only material you have permission to share. Actual papers and dates are deliberately blank. For a large library, consider a proper database and authenticated admin later.
