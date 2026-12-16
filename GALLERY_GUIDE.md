# Photo gallery — owner instructions

The gallery starts empty. Previous photographs have not been included. There is no public upload button: only people who can edit your GitHub repository can publish photos.

## Add photos using GitHub (no coding)

1. Open the website repository on GitHub.
2. Open `assets` → `gallery`.
3. Click **Add file → Upload files**.
4. Select your images and click **Commit changes**.
5. Netlify automatically builds and publishes the gallery on the next successful deployment when continuous deployment is enabled. Check the **Deploys** tab if changes do not appear.

Use JPG/JPEG, PNG, WebP, AVIF or GIF files. Use short descriptive names. Images retain their full composition in gallery tiles; selecting an image opens the original. Images are loaded lazily. If no images are uploaded, visitors see a short empty-state message, not broken placeholders.

## Optional: captions and accessibility

Edit `assets/gallery/captions.json`. Use the exact filename as the key. For example, replace the initial `{}` with the following (only include files you actually upload):

```json
{
  "2026-physiotimes-icons.jpg": {
    "caption": "International Physiotherapy ICONS recognition, 2026",
    "alt": "Dr Vivek Ramanandi receiving the International Physiotherapy ICONS certificate",
    "order": 1
  },
  "2026-research-workshop.jpg": {
    "caption": "Research workshop, 2026",
    "alt": "Workshop participants gathered around physiotherapy research equipment",
    "order": 2
  }
}
```

Example descriptions must be adjusted to match the actual image. If you do not supply a caption or alt text, the filename is converted into readable words. A real visual description is preferable for accessibility. `order` is optional; lower values appear first, followed by filename order. Do not add trailing commas in JSON.

## Remove or replace photos

Delete the unwanted image file in GitHub, or replace it with another image of the same filename. Commit changes. Update/remove the corresponding caption entry if needed.

## Local preview / GitHub Pages without Netlify

Run `node scripts/build-gallery.mjs` from the repository root after adding photos. This refreshes `gallery-data.js`. Then open `index.html` locally or run `python -m http.server 8000`. For GitHub Pages, commit the generated `gallery-data.js` as well. Netlify generates the file automatically, so you do not need to edit it.

## Privacy

Only upload photos you have permission to share publicly. Do not include confidential patient information, names on private screens or certificates that disclose sensitive details. Remove unnecessary EXIF/GPS metadata from images before upload.
