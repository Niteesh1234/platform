# OnePlatform React POC

A polished React + Vite proof of concept for a unified business services platform:

- **Build one product**
- **Build one platform**
- Support it with unified product experience, unified capabilities, platform engineering, shared services / application library, and cross-functional capabilities
- Scale shared services while converging into a single integrated business experience

## What is included

- React component-based product demo
- Executive-ready hero and business value metrics
- Realistic business showcase scenario
- Stakeholder views for Business Sponsor, Service Owner, and Leadership
- Shared services / applications marketplace with filters and request actions
- Product workspace with business priority progress
- Interactive service journey tabs
- Command center modal that demonstrates a composable service activation flow
- Light/dark theme toggle

## Run locally

Install dependencies:

```bash
npm install
```

Run the React development server:

```bash
npm run dev -- --host 127.0.0.1 --port 5173
```

Then visit:

```text
http://127.0.0.1:5173/index.html
```

Build for production:

```bash
npm run build
```

## Files

- `index.html` — Vite app shell
- `src/main.jsx` — React entry point
- `src/App.jsx` — componentized POC experience
- `src/data/platformData.js` — realistic demo data for services, stakeholders, priorities, and roadmap
- `src/styles.css` — visual system, responsive layout, animation, and theme styling
