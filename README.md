# SamX Papers — Final release
Standalone static website. No backend, build step, or paid API.

## Run / upgrade
Extract this ZIP into your SamX Papers repository. Keep your existing `library.json` if you've already published content (the included file is empty). Upload `index.html`, `paper-template.txt`, and the whole `vendor/` directory; retain the license file. Open with VS Code Live Server, or run `python -m http.server 8000` and visit `http://localhost:8000/`. Owner editor: `http://localhost:8000/?owner=1#studio` (adjust the port).

## Import a complete paper in one go
1. Studio > Import whole paper. Paste the complete formatted text or choose one `.txt`, `.md`, `.tex` (using the template structure), or single-paper `.json` file. File selection creates the editable draft immediately. Maximum import file size: 3 MB. PDF OCR is not included; supply transcribed text as planned.
2. Use `paper-template.txt` as the format. Header fields: Subject, Course, Semester, Year, Session, Exam number (optional), Code, Duration, Maximum Marks, Instructions. Optional `Source:` is an HTTPS link to the original paper. Use `Q1.`, `Q2.` etc. and `(a)`, `(b)` etc. Put each `OR` on its own line immediately before the alternate question or part. Enter printed marks once, as `[2.5]` or `[15]` at the end of the relevant line. Section headings are optional and appear only as inline printed headings; there are no section tabs or separate section editors. The importer does not guess exam choice rules or marks. Add `Instructions: ...` immediately after a question or part to attach optional instructions to that item; before the first question it applies to the whole paper. Repeat the prefix for multiple instruction lines.
3. For pasted text, click Create editable draft. For file uploads the draft opens automatically. Open the optional Instructions panel in any question or sub-part to add or remove an instruction. Empty instructions are hidden, and existing papers need no migration. Review the live exam sheet, and manually correct any labels, marks, OR flags or questions. You can still start blank or use an editable preset.
4. Math: inline `$x^2$` or `\(x^2\)`, display `$$\frac{a}{b}$$` or `\[\frac{a}{b}\]`. Put raw LaTeX in the separate equation field if desired. MathJax renders common TeX and AMS equations locally, without a paid API; unsupported macros may not render. Keep delimiters balanced. Normal text remains plain text, not HTML.
5. Open Equation / diagrams within a question or part to attach one or multiple PNG/JPEG/WebP/GIF images (1 MB maximum each). Each image can be removed separately. Compress images; browser storage is limited.
6. Save draft or Save to library. Export `library.json` and replace the hosted repository file, then push. Students see the updated library on reload. Do not overwrite your published file with the blank starter file. Export frequently.
7. Datesheet editor remains under Studio > Manage datesheet. Include actual dates and official PDF links yourself.

## Reader
Continuous exam sheet, centered exam header, serif paper text, compact sub-parts, inline OR, right-aligned marks and bookmark controls. If a main question and its parts both carry marks, the reader shows part marks and hides the duplicate parent total (the original parent value is retained). Print / PDF uses an A4 print stylesheet; the browser controls actual PDF output and pagination. App headings use Patrick Hand; controls use Nunito. Focus only appears on Home. Final release adds restrained route transitions, button press feedback, bookmark bounce and a subtle active timer highlight; motion respects reduced-motion preferences. Exam sheet layout and colors are unchanged. Footer includes the previously supplied WhatsApp community link and Made by samX signature.

## Deploy and integrate
Vercel: import the separate repository as a static project, no build command. Public URL has no `?owner=1`. Owner editor: `YOUR_URL/?owner=1#studio`. Keep all files in the ZIP, including `vendor/tex-svg.js` (MathJax 3.2.1, Apache-2.0 license included).

In SamXStudy, link to `YOUR_URL/#papers` and `YOUR_URL/#dates`; the link back to SamXStudy is already built in. No existing main app files were changed.

## Limitations and verification
Owner mode is a local UI switch, not secure authentication; only people with repo/deployment access can publish. Bookmarks/drafts are local; no cross-device sync. Google Fonts need internet, with fallbacks. Actual papers and dates remain blank; the template is illustrative, not an actual exam. Import structured text, not arbitrary PDFs, full LaTeX documents or unstructured Markdown. Publish only material you may share. See TESTS.txt for checks of this release. Browser/device visual verification remains pending.
