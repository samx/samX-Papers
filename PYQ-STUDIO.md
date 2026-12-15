# PYQ Studio integration

The original editable HTML template is used for the paper renderer. The catalog opens studio.html, keeping existing archived Cloudinary paper images beside the paper on wide screens and below it on narrow screens. Existing image links and the old practice viewer are retained.

Readers do not sign in. Theme preferences and backgrounds are local. Only published studio-* rows are visible publicly. Owner mode requires an existing Supabase Auth user with app_metadata.pyq_admin=true; there is no public signup or role assignment. Local drafts and JSON export remain available after sign-in. Publish uploads raster assets to the existing pyqs bucket and then upserts the paper record. Uploaded public assets are not private; only upload exam material intended for publication. Failed publishing can leave orphan images. No automatic OCR or exact transcription is implied; archived study prompts remain labeled reconstructed until owner verification. Source images are not embedded in themed print export. Use the original full-size image link as needed.

To create a new paper use Owner studio in the catalog. To edit an existing paper use Owner editor on its reader page. An owner must be provisioned before publishing. No new student data or login is introduced.
