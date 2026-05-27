# LocalBazaar

A small OLX-style marketplace assessment project built with plain HTML, CSS, and JavaScript.

## Features

- Mandatory register/login identity saved in browser `localStorage`
- Add product or service listings
- Only logged-in users can post listings or contact sellers
- Attach a listing picture during submission
- Required fields: type, name, detail, category, subcategory, country, state, city, area, and price
- Submitted listings appear immediately on the frontend
- Category pages
- City wise listing pages
- City + category wise listing pages
- Listing detail page
- Search and filter on the main listing page

## Project structure

```text
Marketplace/
  index.html
  assets/
    logo.svg
    screenshots/
  css/
    styles.css
  js/
    app.js
  docs/
    ARCHITECTURE.md
```

Read `docs/ARCHITECTURE.md` for the user/listing model, routing, storage limits, and planned API contract.

## Run

Open `index.html` in a browser, or serve this folder with any static server.

```bash
python -m http.server 8080
```

Then visit `http://localhost:8080`.
