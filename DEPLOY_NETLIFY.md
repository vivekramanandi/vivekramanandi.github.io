# Deploy Version 5 from GitHub to Netlify

1. Extract the ZIP. Make a backup or branch of your current repository before changing it.
2. Replace the old website files with the contents of the ZIP at the repository root (not a nested folder). Delete obsolete files and folders, such as earlier photo folders and guides, if present. Keep `.git` if using Git locally. Do not delete the repository or existing Netlify project.
3. Commit/push to the branch connected to Netlify (usually `main`).
4. In Netlify, use the existing project and check its Deploys tab. If not connected, import the GitHub repository into a project.
5. Build settings: base directory is the repository root, build command `node scripts/build-gallery.mjs`, publish directory `.`. These are supplied in `netlify.toml`; clear conflicting UI build settings if necessary. No npm install or external packages needed.
6. Check the deployed homepage, publications filters, awards section, gallery and résumé downloads. If you already use a custom domain, retain it on the same Netlify project.

Future photos: upload to `assets/gallery/` and commit. The Netlify build regenerates the gallery. See `GALLERY_GUIDE.md`.

For GitHub Pages or local hosting without Netlify, run the build command manually whenever adding/removing photos and commit the generated `gallery-data.js`.
