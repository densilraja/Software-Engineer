# Cart and Coupons

> How the cart stays valid and how coupons are checked in the cart but only used up when the order is placed.

## In one line

The cart is a server-side table with one line per product and a soft stock check; a coupon is evaluated in the cart and redeemed under a row lock at checkout.

## Cart rules

- One cart per customer, created on the first add.
- `UNIQUE (cart_id, product_id)`: adding the same product again increases the quantity.
- Max 50 units of one product.
- Every add or quantity change checks `available = total - reserved` from inventory. This is a soft check without a lock; the real guarantee is at checkout.
- The product must be purchasable: active, not deleted, vendor approved.

```java
public CartResponse addItem(Long userId, CartItemRequest request) {
  Product product = productService.requirePurchasable(request.productId());
  Cart cart = cartRepository.findByUserId(userId).orElseGet(() -> createCart(userId));
  CartItem existing = cart.findItem(product.getId()).orElse(null);
  int newQuantity = request.quantity() + (existing == null ? 0 : existing.getQuantity());
  ensureQuantityAllowed(product, newQuantity);   // <= 50 and <= available
  if (existing == null) cart.addItem(product, newQuantity);
  else existing.setQuantity(newQuantity);
  return toResponse(cart, userId);
}
```

## Coupon rules

| Field | Meaning |
| --- | --- |
| `discount_type` | PERCENTAGE or FLAT |
| `discount_value` | 10 means 10% or ₹10 |
| `minimum_order_amount` | Subtotal needed |
| `maximum_discount` | Cap for percentage coupons |
| `expires_at`, `active` | Validity |
| `per_user_limit` | Uses per customer (counted from `coupon_redemptions`) |
| `total_usage_limit`, `times_used` | Global cap |

```java
public BigDecimal discountFor(BigDecimal subtotal) {
  BigDecimal discount = discountType == DiscountType.PERCENTAGE
      ? MoneyUtils.percentOf(subtotal, discountValue)
      : MoneyUtils.normalize(discountValue);
  if (maximumDiscount != null && discount.compareTo(maximumDiscount) > 0) {
    discount = MoneyUtils.normalize(maximumDiscount);
  }
  return discount.min(MoneyUtils.normalize(subtotal));   // never below zero total
}
```

Example: 20% off, max ₹100, min order ₹199. Cart ₹650: 20% = ₹130, capped to ₹100, total ₹550.

## Evaluate vs redeem

| | In the cart (`evaluate`) | At checkout (`redeem`) |
| --- | --- | --- |
| Lock | none | `SELECT ... FOR UPDATE` on the coupon row |
| Writes | only saves the code on the cart | `times_used + 1`, inserts `coupon_redemptions` |
| If invalid later | cart shows a message, discount 0 | order fails with 422 `COUPON_NOT_APPLICABLE` |

If the order later fails payment or is cancelled, `releaseRedemption` deletes the redemption and decrements usage, so the customer can use the coupon again.

## Interview corner

<details><summary>Two users apply the last use of a coupon at the same time. What happens?</summary>

Both carts show the discount, because evaluate does not lock. At checkout, redeem locks the coupon row, so the two transactions run one after the other. The first increments `times_used` to the limit; the second sees `isExhausted()` and fails with `COUPON_NOT_APPLICABLE`, rolling back its whole order.
</details>

<details><summary>Why keep the cart on the server and not in localStorage?</summary>

It follows the user across devices, the server can validate stock and prices, and checkout reads it directly, so the client can never send its own prices.
</details>

## Quick revision

- One line per product (unique key), max 50, soft stock check on add.
- Coupon: percentage or flat, min order, max discount, per-user and total limits.
- Evaluate in cart (no lock), redeem at checkout (row lock), release on failure or cancel.
