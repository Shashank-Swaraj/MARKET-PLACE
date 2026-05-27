# LocalBazaar Architecture

LocalBazaar is a frontend-only marketplace prototype. The running app is intentionally simple: plain HTML, CSS, and JavaScript with no build step.

The real architecture boundary is not the `usr/` folder. The real boundary is the data model and the storage/API layer the UI talks to.

## Current Architecture

```text
index.html
  loads css/styles.css
  loads js/app.js

js/app.js
  renders views
  handles hash routing
  handles registration/login state
  handles listing creation
  reads/writes browser localStorage
```

Today, the browser stores data here:

```text
Market-Place:user       Current logged-in user
Market-Place:listings   Listings visible in the marketplace
```

This is acceptable for an assessment prototype, but it is not a production backend.

## Core Data Model

### User

```js
{
  id: "uuid",
  name: "Seller name",
  email: "seller@example.com",
  phone: "+919000000000",
  city: "Mumbai",
  joinedAt: "2026-05-28T00:00:00.000Z"
}
```

Phone or email is the login identity. The generated `id` is the internal relationship key.

### Listing

```js
{
  id: "uuid",
  userId: "seller-user-id",
  sellerName: "Seller name",
  sellerPhone: "+919000000000",
  type: "Product",
  name: "iPhone 13",
  detail: "Condition and details",
  category: "Electronics",
  subcategory: "Mobiles",
  country: "India",
  state: "Maharashtra",
  city: "Mumbai",
  area: "Andheri West",
  price: 38900,
  image: "data:image/...",
  createdAt: "2026-05-28T00:00:00.000Z"
}
```

Relationship:

```text
User 1 -> many Listings
Listing many -> 1 User
```

## App Flow

1. App loads seed listings or saved listings from `localStorage`.
2. User registers/logs in with name, email, phone, and city.
3. App creates a hidden generated user ID.
4. User must be logged in before posting.
5. New listings store `userId` and seller contact fields.
6. Listing pages render from the same listing collection.
7. Contact seller action is locked behind login.

## Routes

The frontend uses hash routes so it works without server routing:

```text
#/                                  Home
#/listings                          All listings
#/add                               Add listing
#/listing/:id                       Listing detail
#/categories                        Category index
#/category/:category                Category page
#/cities                            City index
#/city/:city                        City wise listing
#/city/:city/category/:category     City + category listing
```

## API Contract For Real Backend

When this project gets a backend, the frontend should stop talking directly to `localStorage` and talk to API endpoints instead.

Recommended REST endpoints:

```text
POST   /api/auth/register
POST   /api/auth/login
GET    /api/me

GET    /api/listings
POST   /api/listings
GET    /api/listings/:listingId
GET    /api/categories/:category/listings
GET    /api/cities/:city/listings
GET    /api/cities/:city/categories/:category/listings

POST   /api/listings/:listingId/images
POST   /api/listings/:listingId/contact
```

The frontend should call a small data service, for example:

```text
registerUser(data)
getCurrentUser()
createListing(data)
getListings(filters)
getListingById(id)
contactSeller(listingId)
```

In the prototype, those functions can use `localStorage`. In production, the same functions can call the API. That gives a migration path.

## Production Data Storage

A real backend should use database tables or collections:

```text
users
listings
listing_images
seller_contacts or enquiries
```

Images should be stored outside the database in object storage or a server upload folder:

```text
uploads/listings/{listingId}/{imageFile}
```

Do not use raw phone numbers in public URLs or folder names. Phone numbers are personally identifiable information.

If a file-based backend is used, prefer an internal user ID:

```text
users/{userId}/profile.json
users/{userId}/listings/{listingId}/listing.json
users/{userId}/listings/{listingId}/images/{imageFile}
```

Phone can still be unique in the database, but it should not be exposed in file paths.

## About The `usr/` Folder

The `usr/` folder is only a reference template. It does not run, enforce rules, or store live registration data.

It exists to show the earlier storage sketch. The production direction should be the API contract and data model above, not direct browser access to folders.

## Current Limitations

- No real backend.
- No password or OTP verification.
- Registration is stored only in the browser.
- Uploaded images are stored as data URLs in `localStorage`, suitable only for small demos.
- Refreshing in a different browser will not share the same user/listing data.
