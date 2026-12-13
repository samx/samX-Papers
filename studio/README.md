# SamX PYQ Studio (admin)

Open /studio/ in the SamX Papers project. Existing five signature themes and the native SVG renderer are reused from SamX Study's smart-pyq utility. Import PDF/text, edit draft, attach original figures, choose theme, export PNG/SVG or publish WebP. Scans require verified transcription; no marks or diagrams are invented. Existing images can be selected directly. The UI is accessible by URL; writing is protected by server credentials.

## One-time production setup
In the Vercel project connected to samx/samX-Papers, set Production-only environment variables PYQ_ADMIN_KEY (a randomly generated secret of at least 32 characters) and PYQ_GITHUB_TOKEN (fine-grained GitHub credential scoped only to samx/samX-Papers with Contents read/write). Do not commit these or share them in chat. Redeploy after configuration. Use a strong random key and configure Vercel firewall rate limiting for /api/publish-pyq if available. The key is entered for each publish and not persisted by the app.

Publishing creates the WebP and metadata in one non-forced commit to main; main must allow that credential to push. Vercel Git integration deploys the commit. The reader merges the separate catalogue with the existing Cloudinary catalogue. Duplicate Studio IDs are rejected; check for legacy duplicates manually. Images are limited to 3840 px width / 12000 px height / 28 MP and 2.5 MB; very tall originals may be downscaled. No batch OCR or cross-device draft storage. Review all academic content and rights first.

## Test plan
Verify desktop and mobile layout, PDF extraction, original diagrams, PNG export. Verify unauthenticated POST returns 503 before configuration or 401 with wrong key after configuration. In a test environment only, verify a test publish writes both files in one commit, rejects duplicates, and leaves old Cloudinary entries intact. Production publishing is not tested without owner configuration.
