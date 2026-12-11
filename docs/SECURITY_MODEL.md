# Security model

Owner: Agent 05. To be expanded when the backend exists.

## Principles
- Server is the source of truth for price, stock, discounts, currency, order and payment state.
- Payment status changes only via verified webhooks (Payme/Click auth + Stripe signature), idempotent and replay-safe.
- Secrets only in environment/secret stores; .env* is git-ignored.
- Customer sessions: httpOnly, Secure, SameSite cookies; CSRF protection on state-changing requests.
- Strict CSP and security headers on the storefront.
- Rate limits on auth, cart and checkout endpoints.
- Testing only against our own local and sandbox environments.

## Assets to protect
Customer PII and addresses, order history, payment references (no card data stored by us), admin access to Medusa and Sanity.
