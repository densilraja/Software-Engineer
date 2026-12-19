# Vendor Onboarding and Product Management

> How a shop joins the platform, gets approved, and manages its catalogue and stock.

## In one line

A vendor registers (user with role VENDOR + vendor row PENDING), cannot log in until an admin approves, then manages only their own products, images and inventory.

## Registration

`POST /vendors/register` (3 per minute) with personal details, shop name, GSTIN, PAN and business type. Duplicate email, phone, GST or PAN gives 409. The vendor is saved as PENDING.

## Approval workflow

```text
PENDING --approve--> APPROVED --suspend--> SUSPENDED
   \--reject (reason)--> REJECTED
```

- Login checks the vendor status; anything but APPROVED gets 403 `VENDOR_NOT_APPROVED`.
- Approve records `approved_by` and `approved_at`.
- Suspend deactivates all the vendor's products in one update, so they vanish from the shop.
- Each decision publishes `VendorStatusChangedEvent` and an email goes out after commit.

## Managing products

| Endpoint | Rule |
| --- | --- |
| `POST /manage/products` | vendor id taken from the token, never from the body |
| `PUT /manage/products/{id}` | `requireManageable(actor, id)`: admin, or the owning vendor; else 404 |
| `DELETE /manage/products/{id}` | soft delete (`deleted_at`), keeps order history valid |
| `PUT /manage/inventory/products/{id}` | takes the same row lock as checkout |

Product writes evict the `products:byId` cache so shoppers do not see stale data.

## Image upload

- JPEG, PNG or WebP only, checked by **magic bytes**, not by file name or Content-Type.
- Max 5 MB per file, 8 images per product.
- Stored under a generated key (local disk `/app/uploads` volume, or S3 with `STORAGE_TYPE=S3`); never the user's file name.

```java
// first bytes of the file decide the type
JPEG: FF D8 FF
PNG : 89 50 4E 47 0D 0A 1A 0A
WebP: "RIFF" .... "WEBP"
```

## Search

`GET /products` builds a JPA `Specification` from filters (category, price range, brand, text). Text search splits the query into tokens and requires every token to match name or description, so "organic apple" matches "Apple, organic". V7 also added a MySQL FULLTEXT index on `(name, description)` for scaling search.

## Interview corner

<details><summary>How do you stop vendor A editing vendor B's product?</summary>

The URL rule only says "VENDOR or ADMIN". The service then loads the product and compares its vendor with the vendor of the logged-in user. If they differ, it throws ResourceNotFoundException (404), so A cannot even tell the product exists.
</details>

<details><summary>Why check magic bytes?</summary>

The file name and Content-Type are chosen by the client. Someone could upload `shell.php` renamed to `cat.png`. Reading the first bytes tells us what the file really is.
</details>

## Quick revision

- Register as PENDING; only APPROVED vendors can log in; suspend hides all their products.
- Ownership checked in the service, 404 for others' products; soft delete.
- Images: magic bytes, 5 MB, 8 per product, generated keys, disk or S3.
- Search with Specifications and tokens; FULLTEXT index added in V7.
