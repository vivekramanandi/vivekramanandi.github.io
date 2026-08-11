# Deploy to Netlify from GitHub

## 1. Prepare GitHub
1. Create or open the GitHub repository you want to use for the website.
2. Upload the complete contents of this repository to the repository root.
3. Confirm that `index.html` and `netlify.toml` are visible at the top level.
4. Commit the changes.

## 2. Connect Netlify
1. Sign in to Netlify.
2. Choose **Add new project** / **Import an existing project**.
3. Select GitHub and choose the website repository.
4. No build command is required for this static website.
5. Deploy the project.

## 3. Custom domain
After the Netlify deployment works, open **Domain management** in Netlify and add the custom domain you own. Follow the DNS instructions provided by Netlify.

## 4. Future updates
Edit the repository files, commit the changes to GitHub, and Netlify will redeploy the site automatically when continuous deployment is enabled.
