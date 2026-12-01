# Two2Pay web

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
