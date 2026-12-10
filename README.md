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
   - Express starts on http://localhost:3001 (restarts when you save a file)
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
(port 4200) to Express (port 3001). Angular code calls relative URLs like `/api/hello`,
so there are no CORS problems in development.

## Pages
Deliberately unstyled spike: plain HTML, no CSS framework.

| URL | Page |
| --- | --- |
| `/` | Home: API and database status |
| `/patients` | Patient list with search |
| `/patients/new` | Add patient |
| `/patients/:id` | Patient details and appointment history |
| `/patients/:id/edit` | Edit patient |
| `/appointments` | Appointments for a day (`?date=YYYY-MM-DD&doctor=ID`), with check-in, complete, no-show and cancel |
| `/appointments/book` | Book an appointment (`?patient=ID` to preselect the patient) |

Run `npm run seed` in the backend first so there are doctors to book with.

## Where things live
The layout follows what the Angular CLI generates.

```
src/app/
  app.ts / app.html / app.css   root component (nav bar)
  app.routes.ts                 all routes
  models/                       TypeScript types matching the backend's JSON
  services/                     one service per API resource: x.service.ts + x.service.spec.ts
  pages/                        one folder per page component:
    patients/patient-list/        patient-list.ts / .html / .css / .spec.ts
    ...
  utils/                        error messages and name/date formatting
```
- Backend routes: `..\MOFIE_BackEnd\src\routes\`
- New page: `ng generate component pages/<area>/<name>`, then add a route in `app.routes.ts`
  and a link in `app.html`
- New service: `ng generate service services/<name> --type=service`
- Run the tests: `npm test`
