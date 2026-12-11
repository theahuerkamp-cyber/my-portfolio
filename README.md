# Thea Hürkamp — Portfolio

A responsive, multilingual static portfolio built with plain HTML, CSS and JavaScript. The Node server uses only built-in modules.

## Preview locally

Open `index.html` directly in a browser. No build step or package installation is required.

## Run with Node

```bash
node server.js
```

Then visit `http://localhost:8080`.

## Deploy to Google Cloud Run

From this directory, deploy the source folder using the no-build workflow supported by your Cloud Run setup. The server listens on `0.0.0.0` and uses `process.env.PORT` (default `8080`). For example, where supported by your installed gcloud CLI:

```bash
gcloud beta run deploy thea-portfolio \
  --source . \
  --no-build \
  --base-image=nodejs26 \
  --region YOUR_REGION \
  --allow-unauthenticated
```

The project intentionally contains no Dockerfile and has no external Node dependencies. Google currently documents this prebuilt-source workflow under `gcloud beta run deploy`; it requires a supported base image (the example above uses `nodejs26`). This project has no third-party packages, so there is nothing to install with `npm install`. Enable the Cloud Run and Cloud Storage APIs first if they are not already enabled. `--no-build` is a Preview feature and its availability can vary by CLI version and project.

## Languages

Use the EN / DE / FR switcher in the header. The selected language is remembered in browser local storage. English is the default.

## Files

- `index.html` — page structure and portfolio content
- `styles.css` — responsive visual design and motion
- `script.js` — language switching, mobile navigation and small interactions
- `server.js` — zero-dependency static HTTP server
- `assets/thea-portrait.jpg` — supplied portfolio photo
