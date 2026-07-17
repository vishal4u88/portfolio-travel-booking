# ✈️ Voyage — Travel Booking

<p align="center">
  <a href="https://portfolio-travel-booking.vercel.app"><strong>🔗 Live Demo → portfolio-travel-booking.vercel.app</strong></a>
</p>

<p align="center">
  <img alt="Next.js" src="https://img.shields.io/badge/Next.js-15-black?logo=next.js" />
  <img alt="React" src="https://img.shields.io/badge/React-19-149eca?logo=react" />
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript" />
  <img alt="Tailwind" src="https://img.shields.io/badge/Tailwind-3-38bdf8?logo=tailwindcss" />
  <img alt="Deployed on Vercel" src="https://img.shields.io/badge/Deploy-Vercel-black?logo=vercel" />
</p>

**Voyage** is a modern travel booking app built with **Next.js 15 (App
Router)**, **React 19**, **TypeScript**, and **Tailwind CSS**. Browse curated
destinations by category, view trip details, and build a booking — all driven
by demo data, no backend required.

---

## ✨ Features

- **Home** — hero, featured trips, newsletter signup.
- **Destinations** — full list with category filter tabs and quick-add.
- **Trip detail** — description, rating, related destinations.
- **Trips (cart)** — add/remove/quantity, subtotal, persisted across reloads.
- **About** — how it works and values.
- **Responsive** — mobile nav, adaptive grid, touch-friendly controls.

---

## 📸 Screenshots

> Add captured images to `public/screenshots/` and reference them here.

| Home | Destinations |
|------|--------------|
| ![Home](public/screenshots/home.png) | ![Destinations](public/screenshots/destinations.png) |

---

## 🧱 Tech Stack

- **Framework:** Next.js 15 (App Router) · React 19 · TypeScript
- **Styling:** Tailwind CSS
- **State:** React Context (bookings) + `localStorage`
- **Icons:** lucide-react
- **Deploy:** Vercel (static)

---

## 🚀 Getting Started

```bash
npm install
npm run dev      # http://localhost:3000
```

### Production build

```bash
npm run build
npm run start
```

---

## 🚢 Deployment

**🔗 Deployment URL:** https://portfolio-travel-booking.vercel.app

Static Next.js build — **no environment variables required**.

| Variable | Value (production) |
|----------|--------------------|
| — | No environment variables needed (demo data, client state) |

```bash
vercel        # preview
vercel --prod # production
```

---

## 📂 Project Structure

```
portfolio-travel-booking/
├── src/
│   ├── app/  (layout, page, shop, product/[id], cart, about, globals.css)
│   ├── components/  (Nav, Footer, Hero, ProductGrid, AddToCartButton, Newsletter)
│   └── lib/  (data.ts, cart.tsx)
├── package.json · tailwind.config.ts · tsconfig.json
```

All destinations live in `src/lib/data.ts` — edit to customize.

---

## 📈 Future Improvements

- Real date pickers and availability.
- Flight + hotel search integration.
- Maps and itinerary builder.
- Payments (Stripe).
- Real destination photography (currently gradient placeholders).

---

Built with ❤️ by Vishal Jha.
