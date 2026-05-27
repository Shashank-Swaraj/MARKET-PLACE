# `usr/` Reference Folder

This folder is not active application storage.

The running website stores demo data in browser `localStorage`. Browser JavaScript cannot create folders like `usr/{phone}/data/user.json` on a visitor's PC.

This folder remains only as a reference/template from an earlier storage idea.

## Important Security Note

Do not use raw phone numbers as public folder names in a real backend.

Bad production path:

```text
usr/919876543210/data/user.json
```

Better production path:

```text
users/{internalUserId}/profile.json
users/{internalUserId}/listings/{listingId}/listing.json
users/{internalUserId}/listings/{listingId}/images/{imageFile}
```

Phone number can be unique in the database, but it should stay inside protected user data, not in URLs, logs, or public directory structures.

## Preferred Next Step

Define and implement API endpoints:

```text
POST /api/auth/register
POST /api/auth/login
GET  /api/me
GET  /api/listings
POST /api/listings
GET  /api/listings/:listingId
POST /api/listings/:listingId/images
```

That would turn the prototype into a real client-server project.
