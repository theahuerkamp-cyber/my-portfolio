[README.md](https://github.com/user-attachments/files/36268188/README.md)
# Thea Hürkamp – Portfolio

Static website (HTML, CSS, JavaScript) in German, English and French. No build step, no dependencies.

## Preview locally
- Double-click `index.html`, or
- run `npm start` and open http://localhost:8080

## Edit your content
- All texts (EN / DE / FR) are in `script.js`, in the block `TRANSLATIONS` at the top.
- Colors and fonts: `styles.css`, the `:root` block at the top.
- Email address: `EMAIL` at the top of `script.js` and the `mailto:` link in `index.html`.
- Optional app screenshot for the phone in the FlowFlat section: save it as `assets/flowflat-screenshot.png` (portrait, about 9:19). Without it, the phone shows the FlowFlat name and a house icon.
- Your photo: `assets/thea.jpg`.

## Put it on GitHub
1. On github.com click **+** (top right) > **New repository**, name it (e.g. `portfolio`), click **Create repository**.
2. Click **uploading an existing file**, drag in ALL files and the `assets` folder, then **Commit changes**.
3. Optional, free hosting: **Settings** > **Pages** > Source **Deploy from a branch** > Branch `main`, folder `/ (root)` > **Save**. After a minute the link appears on that page.

## Deploy to Google Cloud Run (without build)
`--no-build` is a Preview feature of Cloud Run and uses `gcloud beta`. From this folder:

```
gcloud beta run deploy portfolio \
  --source . \
  --region=europe-west1 \
  --no-build \
  --base-image=nodejs24 \
  --allow-unauthenticated
```

`--allow-unauthenticated` makes the site public. Docs: https://docs.cloud.google.com/run/docs/deploying-source-code
