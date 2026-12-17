# வீரன் வயல் – Veeran Vayal (Demo Village Portal)

**நம்ம ஊர் – நம்ம பெருமை | Our Village – Our Pride**

A static frontend-only demo web application for transparently sharing village income, expenses, bills, property leases, temples, festivals, meetings, notices, photos, and printable reports in Tamil and English.

---

## How to Run Locally

```bash
npm install
npm run dev
```

To create and preview the production build:

```bash
npm run build
npm run preview
```

---

## Demo Logins

| Role | Username | Password | Access |
|---|---|---|---|
| தலைவர் / President / Admin | `admin` | `admin123` | View, add, edit, delete |
| ஊர் மக்கள் / Village People | `village` | `village123` | View only |

Each login page also includes a **Fill for me** button for quick testing.

---

## Important Demo Limits

- **No backend or real authentication:** The demo login does not protect real data. Never enter sensitive or real personal data.
- **Browser-local storage only:** All edits and uploaded photos are saved in `localStorage` of the current browser on the current device. Other visitors cannot see your changes, and clearing browser data erases them.
- **Sample content:** Village introduction, history, committee names, dummy phone numbers (`00000 00001`–`00008`), bills/receipts, and gallery photos are sample placeholders.
- **Placeholder illustrations to replace with real photos:** `src/assets/photos/hall.svg` (Community Hall) and `src/assets/photos/dev-light.svg` (Street Light) use green vector illustrations and should be replaced with real village photos before going live.
- **Photo Credits:** All downloaded Wikimedia Commons photos are credited in `src/data/photoCredits.js` and viewable from the footer's **Photo Credits** button.

---

## How to Put It Online

Because the app is 100% static and uses React Router's `HashRouter`, you can deploy the `dist/` folder created by `npm run build` to any static host with zero server configuration:

1. Run `npm run build`.
2. Upload the `dist/` folder to **Netlify Drop**, **Cloudflare Pages**, **Vercel**, or **GitHub Pages**.
3. Page refreshes work out of the box on all routes.
