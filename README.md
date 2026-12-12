# TwoPay web

```bash
npm install
npm run dev     # local development
npm run build   # type-check and production build
```

- `src/pages` — one folder per section: home, flights, buses, recharge, auth, account, support, info
- `src/components` — shared layout and UI pieces
- `src/data` — sample data (there is no backend yet)
- `src/routes`, `src/App.tsx` — URL map

Desktop (1024px and wider) is the 1440px design scaled to the screen, so use rem rather than px.

## Placeholders to replace

- Images in `src/assets` were cropped from design screenshots. Replace them with the original Figma exports (same file names).
- Authentication, payment (CCAvenue), bookings and support tickets are prototypes only. Account pages are not protected.

## Bill payments (Bharat Connect)

- Pages are in `src/pages/bills`; they use the `/b2c/bills/*` APIs of the TwoPay backend.
- The backend must have these APIs. For a local backend set `VITE_API_PROXY_TARGET=http://localhost:4000` in `.env.local`.
- Paying uses the backend's test confirmation until a payment gateway is connected.
- Add the official logos and sound to `src/assets/bbps` before asking for front-end approval.
