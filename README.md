# Drivo web (Next.js)

Clickable prototype of the Drivo Passenger and Driver apps, built with Next.js. Every screen is an exact export of the Figma file "Drivo App (Copy)", linked with the same prototype connections as Figma.

## Run locally
    npm install
    npm run dev
Open http://localhost:3000

## Deploy on Vercel
1. Create a new, empty GitHub repo. Open this `drivo-web` folder, select everything inside it (`app`, `public`, `package.json` …) and **drag it onto the GitHub upload page** so the `app` and `public` folders keep their structure. The project has only 19 files.
2. On vercel.com: Add New → Project → import the repo.
3. Framework preset: **Next.js**. Leave build command and output as default. Deploy.

## Project structure
- `app/page.tsx` — page markup (side panel + phone)
- `app/layout.tsx` — title, icons, manifest, font
- `app/globals.css` — all styles
- `public/player.js` — the prototype player (loads `screens.js` first): screen data, Figma links, back buttons, text inputs, OTP/PIN boxes, camera, photo uploads and selfie face check
- `public/screens.js` — all 343 screen images in one file
- `public/fa/` — face-api.js (MIT licence) and the tiny face detector model used for the selfie check

## What works
- All 319 screens and 1,358 Figma links, timed screens, sheets, dialogs and toasts
- Back button on screens that had none, swipe from left edge, ← / Backspace key
- Text fields, notes, chat boxes, OTP and ride PIN boxes
- Selfie (P122) and document capture (D07) use the camera (https or localhost only); without a camera the photo picker opens
- Selfie and profile photo must contain exactly one face, checked in the browser
- CNIC, vehicle, cargo and parcel photo slots open the photo picker
- Typed text and photos stay in the open tab; nothing is uploaded
