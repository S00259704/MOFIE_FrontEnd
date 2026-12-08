# MOFIE

Angular frontend (this folder) + Express backend (`..\MOFIE_BackEnd`).

## First run
Install packages once in each folder (VS Code terminal: **Terminal → New Terminal**):
```
cd ..\MOFIE_BackEnd
npm install
cd ..\MOFIE_FrontEnd
npm install
```

## Run in VS Code
1. **File → Open Workspace from File…** → `MOFIE.code-workspace` (in this folder).
   Both folders appear in the Explorer. Install the recommended extensions if prompted.
2. Open **Run and Debug** (Ctrl+Shift+D), pick **Full stack (Express + Angular)**, press **F5**.
   - Express starts on http://localhost:3000 (restarts when you save a file)
   - Angular starts on http://localhost:4200 and Chrome opens showing "Hello from Express!"
   - Breakpoints work in both the backend `.js` files and the Angular `.ts` files.

## From a terminal instead
```
# terminal 1
cd MOFIE_BackEnd  && npm run dev
# terminal 2
cd MOFIE_FrontEnd && npm start
```
Then open http://localhost:4200.

## How they connect
`proxy.conf.json` forwards every `/api/...` request from the Angular dev server
(port 4200) to Express (port 3000). Angular code calls relative URLs like `/api/hello`,
so there are no CORS problems in development.

## Where to add things
- Backend routes: `MOFIE_BackEnd\src\routes\api.js`
- Try the API: `MOFIE_BackEnd\requests.http` (REST Client extension)
- Frontend API calls: `src\app\services\api.service.ts`
- Home page: `src\app\app.html`
