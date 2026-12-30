# Manny's White House

A showcase & booking-request website for a single, fully self-contained house in
**Upstation, Bamenda** (North-West Region, Cameroon). Guests can view the house,
check which days are free, pick their check-in / check-out dates, and choose to pay
by **cash**, **MTN Mobile Money (MoMo)** or **Orange Money**.

- **Front-end only:** React + Vite (mobile-first, fully responsive). No backend.
- A booking produces a **booking request** with a reference number; the guest sends
  it to the owner over **WhatsApp or phone** to confirm. Nothing is stored yet.

> A full backend (authentication with Firebase, a Postgres database, saved bookings
> and online payments) is planned as a later phase. This version is the static site.

---

## Running it

```bash
npm install      # first time only
npm run dev      # starts the site on http://localhost:5173
```

`npm run dev` also prints a network address (e.g. `http://192.168.x.x:5173`) you can
open on your phone to test on a real device.

Other scripts:

```bash
npm run build     # production build into /dist (static files)
npm run preview   # preview the production build locally
```

**Deploying:** run `npm run build` and host the contents of `/dist` on any static
host (Netlify, Vercel, GitHub Pages, Firebase Hosting, etc.). No server required.

A `netlify.toml` is included, so on **Netlify** you can just connect this repo and
deploy with no extra setup — it builds with `npm run build` and publishes `dist/`.

---

## Where to change things

Everything the owner edits lives in **one config file**, `src/config/house.js`:

| What | Where in `src/config/house.js` |
| --- | --- |
| House name, description, details | `name`, `tagline`, `description`, `details` |
| **Price per night**, fees, minimum stay | `pricing` |
| **Blocked / booked dates** (shown as unavailable) | `blockedDates` |
| **Photos** | `images` |
| Exact **location** + map link | `location` |
| Contact numbers (phone / WhatsApp / email) | `contact` |
| **MoMo / Orange Money** numbers to pay into | `payment` |

### Photos
Real photos of the house live in `public/images/` and are wired up in
`src/config/house.js` (`images` list — the first one is the big hero photo; the
whole list is the gallery). The Bamenda view photo also appears in the Location
section (`location.image`).

To add or replace one: drop the file in `public/images/` and point its `src` at
it, e.g. `src: '/images/kitchen.jpg'`. Any entry left as `src: null` shows a tidy
"photo coming soon" placeholder. *(There is no kitchen photo yet — add one when
you have it.)*

### Setting the price
In `pricing`, the values are **placeholders** (marked ⚠️). Replace `pricePerNight`,
`cleaningFee`, etc. The booking summary and totals update automatically.

### Marking dates as booked
Because there is no database yet, the owner marks already-booked periods by hand in
`blockedDates` (inclusive `"YYYY-MM-DD"` ranges). Remove a range when it frees up.
The sample ranges are just there to show the calendar marking days as taken.

### Setting the location
In `location`, update the area text and paste a Google Maps embed URL into `mapUrl`
to show a live map (otherwise a placeholder is shown).

---

## How booking works (for now)

1. The guest picks their dates on the calendar (past days and anything in
   `blockedDates` are disabled).
2. They enter their name, email and phone, and choose the number of guests.
3. They pick a payment method (cash / MTN MoMo / Orange Money) and confirm.
4. They get a **booking request** with a reference, and a one-tap **WhatsApp**
   message (or a phone call) pre-filled with all the details to send to the owner.

Nothing is saved on a server, and no money is charged online — the owner confirms
the dates and collects payment directly. This is by design until the backend phase.

---

## Planned next phase (backend)

- **Authentication** (e.g. Firebase) so guests have accounts.
- A **Postgres** database to store bookings, so availability is shared across all
  visitors automatically instead of being edited by hand in `blockedDates`.
- **Online payments:** real MTN MoMo (Collection API) and Orange Money (Web Payment
  API) charges — these need secret API keys that must live on a server, never in the
  browser. See the note at the top of `src/components/PaymentOptions.jsx`.
- An **admin page** for the owner to manage bookings, plus email/SMS notifications.

---

© Manny's White House · Upstation, Bamenda, Cameroon
