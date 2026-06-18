# Bazaar checkout — engineering handoff

The design + interaction is complete on both surfaces. This maps each
step and affordance to its **real operation**, and specifies the
**money & security spine** that must replace the prototype's simulated
payment. Nothing visual changes — this is the wiring contract.

> **Prototype boundary.** The HTML prototypes simulate the payment
> (a calm `securing → finalizing` beat stands in for confirm + webhook;
> decline/3DS/in-flight are scripted). The real Stripe integration,
> the order-domain API, and the webhook finalization are **net-new in
> the wiring** and cannot exist in the prototype — they're specified
> here.

Files:
- `client/checkout.jsx` — web. `CheckoutApp` is the interactive flow
  (two-column desktop + mobile); `CheckoutFlow` is the static
  state-matrix used by `web/Bazaar Checkout.html`.
- `client/app-checkout.jsx` — native. `CheckoutFlow` (interactive),
  `PaymentSheet` (sim of Stripe PaymentSheet), `PayBeat`.
- `client/checkout-data.jsx` — display fixtures only.
- Live click-throughs: `app/Bazaar Checkout - Full flow.html` (app),
  `app/Bazaar Checkout - Web flow.html` (web). Each has a scenario picker.

---

## 1 · Canonical path (confirm with backend — §8 flag)

Built against the **order-domain** path (carries the signed token,
gift-card coverage, jurisdiction tax, post-refactor comments):

```
getMyCart / getGuestCart(sessionToken)
  → calculateShipping(country, countryId)
  → [applyDiscountCode / redeemGiftCard]
  → [magic-link auth → mergeGuestCart(sessionToken)]
  → createCheckoutPaymentIntent(country, countryId, rateId, zoneId)
  → Stripe PaymentSheet / Payment Element (collects + confirms card, 3DS)
  → placeOrder(shipping, billing, rateId, zoneId, method, intentId, notes, guestEmail)
  → [Stripe webhook payment_intent.succeeded finalizes server-side]
  → getOrderConfirmation(id, token)
```

**Confirm before building:** (a) this path vs the `cart`/`CartResponse`
route; (b) the guest `sessionToken` mechanism. Quick reconciliation,
not a redesign.

## 2 · Step → operation

| Step | Affordance | Operation |
|---|---|---|
| Cart | load | `getMyCart` / `getGuestCart(sessionToken)` → `ShopCart` |
| Cart | qty edit | `updateCartItem(itemId, qty, sessionToken?)` — optimistic, reconciled |
| Cart | remove | `removeFromCart(itemId, sessionToken?)` |
| Cart | OOS "Notify me" | `joinProductWaitlist(productId, variantId, email?)` |
| Cart | gift options | held in flow state → `placeOrder` (flags + message in `notes`) |
| Address | saved list | `getMyAddresses` → `[ShopAddress]` |
| Address | add / edit / delete | `createAddress(input)` / `updateAddress` / `deleteAddress` |
| Address | autocomplete | Google Places / Loqate |
| Address | region-blocked | `calculateShipping` returns no rates → `regionBlocked` |
| Auth gate | magic-link | existing passwordless flow → on success `mergeGuestCart(sessionToken)` |
| Auth gate | guest | continue; `guest_email` passed to `placeOrder` |
| Delivery | rates | `calculateShipping(country, countryId)` → `rates[]` |
| Payment | discount / gift card | `applyDiscountCode(code, sessionToken?)` / `redeemGiftCard(code)` |
| Payment | wallets + card | Stripe PaymentSheet (app) / Payment Element (web) |
| Payment | Pay | `createCheckoutPaymentIntent` → confirm via SDK → `placeOrder(…, payment_intent_id)` |
| Confirmation | render | `getOrderConfirmation(id, token)` → `ClientOrder` |

## 3 · ★ Money & security spine (must be exact)

1. **Server-authoritative totals.** `createCheckoutPaymentIntent`
   returns `amount` built from server catalogue prices + shipping + tax
   + gift-card coverage. The client's running total (`ckTotals` /
   `Summary`) is **display-only** — render the server's numbers, never
   compute the charge. A tampered client cart cannot change what's
   charged.
2. **Card never touches Heelar (PCI SAQ-A).** PaymentSheet / Payment
   Element tokenizes the PAN directly with Stripe; it never reaches
   Heelar servers or client state. The reassurance line ("straight to
   our payment provider — Heelar never sees or stores it") is therefore
   literally true.
3. **Webhook-finalized, never client-trusted.** Paid-state is confirmed
   by the Stripe webhook `payment_intent.succeeded` — idempotent,
   signature-verified, server-side. `placeOrder` initiates; the client
   reaching the confirmation screen is a **view**, not the source of
   truth. (Prototype's `finalizing` beat = this finalization.)
4. **Idempotency.** `placeOrder` and intent creation carry an
   **idempotency key** so a double-tap / retry can't create two orders
   or two charges. (Prototype: the double-submit guard on `payStage`.)
5. **Payment-in-flight recovery.** On relaunch mid-payment, **reconcile
   against the PaymentIntent**: succeeded → surface the order (no
   re-charge); otherwise → clean retry. (Prototype: the `inflight`
   scenario → "Picking up where you left off" → `reconcile()`.)
6. **Fresh price/stock at the boundary.** Revalidate server-side on
   entering checkout *and* at pay. `oos` / `pricechange` are this — show
   and resolve before charging. Never charge a stale basket.
7. **SCA / 3DS** handled by the Stripe SDK (required UK/EU). On success
   continue to `placeOrder`; on failure treat as declined.
8. **Gift-card-fully-covers.** When `fully_covered_by_gift_card` is
   true, skip the card step and `placeOrder` against the gift-card
   balance.

## 4 · States (all reachable in both prototypes via the picker)

`happy · oos · pricechange · discount · gift · auth · newaddress ·
region · offline · expired · declined · in-flight · empty · loading`

Trust-critical ones run as **live transitions** (not just frames):
`declined` (decline → calm alert → retry succeeds, no double charge),
`in-flight` (reconcile → order), the `oos` CTA-block gate, and the
double-submit-guarded pay beat.

## 5 · Brand laws held

Poppins only · sand surfaces · Royale Green primary · shadow-lifted
cards, no borders/left-accents · dark mode · 0.1Hz stillness (the
processing orb is a single calm beat, **not** a pulse) · **no dark
patterns** (no countdowns, no fake scarcity — OOS → waitlist; honest
always-visible total; real card-safety + 14-day-returns reassurance;
confirmation is an afterglow, no upsell wall).
```
```
