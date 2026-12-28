# Jodhpur Yatra Feedback

Anonymous feedback form for the Jodhpur Jain yatra, 23-29 Dec 2026.
Live: https://jodhpur-yatra.vercel.app

- `index.html` - the form page (temple photos and the blue wall texture in `img/`)
- `api/submit.js` - saves each response to private Vercel Blob storage
- `api/responses.js` - reads responses back, protected by the `RESPONSES_KEY` env var

Deploy: Vercel project `jodhpur-yatra`, needs a Blob store connected
(`BLOB_READ_WRITE_TOKEN`) and `RESPONSES_KEY` set in project env.
