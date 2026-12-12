[README.md](https://github.com/user-attachments/files/36260404/README.md)
# Thea Hürkamp — Portfolio (GitHub Pages)

This is a static website made with plain HTML, CSS and JavaScript. It is designed to be hosted directly with **GitHub Pages**. No Node.js server, build step, package installation or external dependencies are required.

## Files

- `index.html` — page structure and content
- `styles.css` — responsive styling
- `script.js` — language switcher, mobile navigation and small interactions
- `assets/thea-portrait.jpg` — portfolio portrait
- `.nojekyll` — tells GitHub Pages to serve the files as-is

## Publish with GitHub Pages

1. Sign in to [GitHub](https://github.com/) and create a new repository. For example, call it `portfolio`.
2. If you want the repository to be public, choose **Public** (the simplest option for a free GitHub Pages site).
3. Open the new repository and choose **Add file → Upload files**.
4. Upload the *contents* of this folder — `index.html`, `styles.css`, `script.js`, `.nojekyll`, `README.md` and the `assets` folder. Do not upload the outer folder as a nested folder; `index.html` must be in the repository's top level.
5. Commit the files to the `main` branch.
6. In the repository, open **Settings → Pages**.
7. Under **Build and deployment**, choose **Deploy from a branch**.
8. Select branch **main** and folder **/(root)**, then click **Save**.
9. Wait a minute or two. GitHub will show the published website address in **Settings → Pages**.

For a repository named `portfolio`, the address usually looks like:

`https://YOUR-GITHUB-USERNAME.github.io/portfolio/`

If you name the repository `YOUR-GITHUB-USERNAME.github.io`, the address is usually:

`https://YOUR-GITHUB-USERNAME.github.io/`

## Updating the website

Edit the relevant file locally, then upload the changed file(s) to the same location in the GitHub repository and commit the changes. GitHub Pages republishes the site automatically.

## Notes

- The site uses relative paths (`styles.css`, `script.js` and `assets/thea-portrait.jpg`), so it works both from a repository subpath and from a user-site root.
- The English, German and French language switcher runs in the browser. The selected language is remembered in that browser.
- Google Fonts are loaded from Google Fonts when a visitor has an internet connection; system-font fallbacks are included.
- This GitHub Pages version intentionally does not include `server.js` or `package.json`: GitHub Pages serves static files and does not run a Node.js server.
