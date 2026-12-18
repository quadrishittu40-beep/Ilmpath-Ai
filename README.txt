# IlmPath AI — Stage 2 frontend update

## Files
- `ai-bridge.js`: connects the existing tutor form to the Vercel API and suppresses the old scripted demo handler.
- `index.html`: updated to load `ai-bridge.js` after the existing `app.js`.

## Install
Upload both files to the root of the existing GitHub repository, replacing `index.html` and adding `ai-bridge.js`.
Do not delete or replace the existing `app.js`, `styles.css`, manifest, service worker, or assets.

The API key must be configured only as an encrypted Vercel environment variable named `OPENAI_API_KEY`.
