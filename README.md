# SamX Papers — Smart PYQ reader

One production interface: `pyqs/index.html`. Root and the former `pyqs/smart.html` route redirect to it, preserving query parameters and fragments. No old image-first UI or legacy editor is deployed.

## Run
Serve the repository with any static HTTP server (e.g. `python -m http.server 8000`); visit `/pyqs/`.
The app reads `library.json` and uses local MathJax in `vendor/`. Keep both, plus the manifest and icon.

## Features
Structured papers, search, source-checked filter, suggested notes topic links, priority and recurring-topic candidates, active recall, local question and paper bookmarks, self-assessed timed mocks. Images remain optional source links; two ambiguous image matches are separately archived. Existing mapped image-paper bookmarks are migrated locally; prior question progress uses its existing keys. Owner mode at `/pyqs/?owner=1` supports local text corrections and JSON export; it is not authentication or a direct publishing interface.

## Academic limitations
Existing OCR transcriptions remain draft except the source-checked UHV 2025 example. Related-topic candidates are not exact repeated questions. Most worked answers are not reviewed. Verify exam instructions and marks against original sources. Never overwrite the published library with an empty export.

## Maintenance
Publish reviewed `library.json` via GitHub, retaining stable IDs and exam metadata. The older bulk import and datesheet editor have been retired from production; use the Study planner for dates.
