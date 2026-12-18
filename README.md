# IlmPath AI — Starter Prototype

A mobile-first bilingual (English/Arabic) Islamic learning PWA prototype.

## Included
- Responsive student dashboard
- Level selector for Primary, JSS, SS, tertiary, adult and traditional learners
- Course library with search, category filtering and bookmarks
- English/Arabic interface toggle with RTL layout
- AI Tutor conversation interface with clearly labelled demo responses
- Interactive five-question quiz
- Local demo progress tracking
- PWA manifest, icon and service worker for installability/offline shell

## Important limitations
This is a front-end prototype. The tutor responses are scripted demonstrations, not live AI. Progress is stored in the current browser only. There is no authentication, shared database, teacher portal backend, verified source retrieval, payment system or live AI integration yet.

Before public launch:
1. Add a secure server-side AI endpoint; never expose an API key in browser code.
2. Build a reviewed Islamic source library with traceable references.
3. Have qualified scholars review content and safety policies.
4. Add authentication, database, roles, backups and privacy controls.
5. Test PWA installation on Android, iOS and desktop over HTTPS.

## Run
Serve this folder using any local static web server or deploy it to an HTTPS static host. Open `index.html` directly for a basic preview, but PWA installation and service-worker features require HTTPS or localhost.
