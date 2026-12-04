# TECH PATH — Free Public Deployment & QR Code Guide

TECH PATH is a static React + TypeScript + Vite application with zero backend dependencies. It can be hosted for free on **Netlify** or **Vercel** with automatic HTTPS and direct route support for all 10 QR code destinations.

## Option 1: Deploy for Free on Netlify (Recommended)

1. Push this project to a GitHub repository (or run `npm run build` and drag-and-drop the `dist/` folder to [app.netlify.com/drop](https://app.netlify.com/drop)).
2. If connecting via GitHub:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
3. `netlify.toml` is already included, so direct links like `/iot`, `/cybersecurity`, and `/ai-development` work on first load and page refresh.

## Option 2: Deploy for Free on Vercel

1. Push this project to GitHub and import it at [vercel.com/new](https://vercel.com/new).
2. Vercel auto-detects Vite (`npm run build`, output `dist`).
3. `vercel.json` is already included for SPA routing.

## Generating the 10 Printable QR Codes

1. Open your published HTTPS URL and navigate to **`/qr-codes`** (e.g. `https://your-site.netlify.app/qr-codes`).
2. Confirm the **Public Deployment Base URL** field matches your live HTTPS domain.
3. Click **Download PNG** under each of the 10 specializations to save high-resolution QR codes for university brochures and announcement boards.
