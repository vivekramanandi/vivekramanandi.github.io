# Upload your photos here

1. In GitHub, open `assets/gallery/`.
2. Select **Add file → Upload files** and upload JPG, JPEG, PNG, WebP, AVIF or GIF images. Commit the change.
3. Netlify runs `node scripts/build-gallery.mjs`, detects all supported images and publishes the gallery. No HTML or CSS changes are needed.
4. Use descriptive filenames (e.g. `2026-physiotimes-icons.jpg`). For accurate captions and screen-reader descriptions, edit `captions.json` as shown in the root `GALLERY_GUIDE.md`.
5. To remove a photo, delete its file from this folder and commit. Remove its caption entry if present.

Only upload images you have permission to publish. Avoid patient identifiers and private screenshots. Consider exporting images with metadata removed, at 1200–1600 pixels wide and under 500 KB where practical. Do not upload HEIC files; export as JPEG first.
