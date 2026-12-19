# Cap Market — Online Cap Store Landing Page

![Cap Market storefront screenshot](screenshot.png)

## What this is for

A static storefront website (HTML, CSS, and JavaScript) for **Cap Market**, an online cap shop for the Philippines. Customers can browse caps by style, search and sort the collection, view product details, add caps to a bag, and go through a demo checkout with Cash on Delivery, GCash, or Maya.

## Features

- **Shop the collection** — 12 cap styles across Snapbacks, Truckers, Dad Hats, 5-Panels, Fitted, and Performance.
- **Filters & search** — filter by style, search by keyword, and sort by featured, price, rating, or newest.
- **Product quick view** — open any cap for details, pricing, rating, and add-to-bag options.
- **Shopping bag drawer** — running totals, shipping, and a free-shipping progress meter (free over ₱1,500).
- **Demo checkout** — full name, mobile number, delivery address, and payment method (Cash on Delivery, GCash, or Maya), followed by an order confirmation screen.
- **The Drop banner** — featured Rope Trucker cap.
- **Why Cap Market** — quality, Cash on Delivery, 7-day easy exchange, and 24-hour shipping highlights.
- **Reviews** — customer testimonials from across the Philippines.
- **Cap Club signup** — newsletter form for 10% off and fresh drop updates.

## Notes

- The storefront is split across `index.html`, `css/`, and `js/`.
- Products are demo data in `js/products.js` (`window.CAP_PRODUCTS`).
- Cart contents are saved in the browser via `localStorage`.
- Checkout and the newsletter form are front-end demos; no real payment is processed and no data is sent to a server.
- Fonts (Anton and DM Sans) are loaded from Google Fonts.

## Run locally

Open `index.html` in any modern browser — no build step or server needed.
