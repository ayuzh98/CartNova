# CartNova Technical Audit Report

**Date:** 2026-11-30  
**Scope:** Frontend, Spring backend, REST APIs, persistence mappings/migrations, security, and available automated tests.  
**Database safety:** All API tests used an isolated in-memory H2 database. No MySQL instance or production data was accessed; no destructive SQL was run.

## 1. Project Overview

| Area | Status |
|---|---|
| Frontend | Partially functional. Authentication and selected admin screens call the API, but the storefront still uses sample catalog data and localStorage for cart, wishlist, checkout, orders, and several profile fields. |
| Backend | Java 25 with Spring Boot 4.1.1. REST endpoints, validation, BCrypt, JWT authentication, role checks, service-level transactions, and Flyway migrations are present. |
| Database | MySQL schema and migrations are defined. Runtime uses `ddl-auto=validate`; actual MySQL migration/constraint behavior was not verified. |
| Integration | Partial, not end-to-end. Several customer-facing screens do not use the backend APIs that already exist. |

## 2. Issues Found

| Issue | File/Class | Severity | Status |
|---|---|---:|---|
| Placeholder `ONLINE` checkout could be recorded as paid without a payment provider or server-side verification. | [OrderService.java](./cartnova-backend/src/main/java/com/cartnova/backend/service/OrderService.java), [checkout.html](./frontend/checkout.html), [checkout.js](./frontend/js/checkout.js) | High | Fixed: online checkout now returns 400, the UI option is disabled, and the local demo path cannot mark it paid. No payment provider exists. |
| Admin could skip/reverse fulfillment states and cancel shipped orders, potentially restoring stock after dispatch. | [OrderService.java](./cartnova-backend/src/main/java/com/cartnova/backend/service/OrderService.java) | High | Fixed: status transitions must advance one step; cancellation is limited to PLACED/CONFIRMED; repeated cancellation does not restore stock twice. |
| Storefront catalog still uses hardcoded `CartNovaData`; `USE_MOCK` is true; cart, wishlist, checkout, and order history are localStorage-backed. Customer orders and cart changes therefore are not persisted to the backend. | [api.js](./frontend/js/api.js), [data.js](./frontend/js/data.js), [products.js](./frontend/js/products.js), [cart.js](./frontend/js/cart.js), [checkout.js](./frontend/js/checkout.js), [orders.js](./frontend/js/orders.js) | High | Open. This audit did not attempt a broad frontend migration without frontend test tooling. |
| Admin product management also edits a localStorage overlay instead of using the product CRUD API. | [admin.js](./frontend/js/admin.js) | High | Open. |
| Customer cancellation is implemented only against localStorage; there is no customer-facing cancellation endpoint. | [orders.js](./frontend/js/orders.js), [OrderController.java](./cartnova-backend/src/main/java/com/cartnova/backend/controller/OrderController.java) | High | Open. Admin status changes are protected and now enforce the transition rules. |
| Frontend checkout shipping calculation (₹49 under ₹999) does not match backend checkout (zero shipping). The frontend currently computes its own totals, so displayed/order totals can differ from backend totals. | [cart.js](./frontend/js/cart.js), [OrderService.java](./cartnova-backend/src/main/java/com/cartnova/backend/service/OrderService.java) | Medium | Open; reconcile pricing rules during frontend/API integration. |
| Staff login and forgot-password pages have no corresponding staff/password-reset API implementation. | [staff-login.html](./frontend/staff-login.html), [forgot-password.html](./frontend/forgot-password.html), backend controllers | Medium | Open; report as unavailable, not tested. |
| MySQL-specific Flyway migrations and constraints were not executed; tests disable Flyway and use H2 `create-drop`. | [application.properties](./cartnova-backend/src/main/resources/application.properties), [application.properties](./cartnova-backend/src/test/resources/application.properties) | Medium | Unverified. Requires a disposable MySQL test instance before staging. |
| Product paging serializes Spring `PageImpl` directly; test output warns that its JSON structure is not guaranteed stable. | [ProductController.java](./cartnova-backend/src/main/java/com/cartnova/backend/controller/ProductController.java) | Low | Open. |

## 3. API Testing Report

The following results are from `ApiVerificationTest` using MockMvc and H2, not from a live MySQL-backed application.

| Endpoint | Method | Result | HTTP status |
|---|---|---|---|
| `/api/health`, `/actuator/health` | GET | Health responses verified | 200 |
| `/api/auth/register` | POST | Customer registration; forged `role=ADMIN` ignored; duplicate and invalid input checked | 201 / 409 / 400 |
| `/api/auth/login` | POST | Valid login and invalid credentials checked | 200 / 401 |
| `/api/auth/me` | GET, PATCH | Current user and profile update checked | 200 |
| `/api/auth/password` | POST | Incorrect and correct current password checked | 400 / 204 |
| `/api/products`, `/api/products/{id}` | GET | List, search, found and missing product checked | 200 / 404 |
| `/api/products`, `/api/products/{id}` | POST, PUT, DELETE | Admin create/update/soft-delete checked | 201 / 200 / 204 |
| `/api/categories`, `/api/categories/{id}` | GET | List, found and missing category checked | 200 / 404 |
| `/api/categories`, `/api/categories/{id}` | POST, PUT, DELETE | Admin create/update/soft-delete checked | 201 / 200 / 204 |
| `/api/cart`, `/api/cart/items`, `/api/cart/items/{itemId}` | GET, POST, PUT | Authentication, add, update, and totals checked | 401 / 200 |
| `/api/wishlist`, `/api/wishlist/{productId}` | GET, POST, DELETE | List/add/remove and duplicate add checked | 200 / 201 / 409 |
| `/api/compare`, `/api/compare/{productId}` | GET, POST, DELETE | List/add/remove/clear and duplicate add checked | 200 / 201 / 409 / 204 |
| `/api/addresses`, `/api/addresses/{id}` | GET, POST, PUT | Create/list/update and cross-user ownership check | 200 / 201 / 404 |
| `/api/checkout` | POST | COD checkout and unavailable online payment checked; rejected online checkout leaves cart intact | 201 / 400 |
| `/api/orders`, `/api/orders/{id}`, `/api/orders/{id}/tracking` | GET | History, owner access, cross-user access, tracking checked | 200 / 404 |
| `/api/admin/dashboard`, `/api/admin/users`, `/api/admin/orders` | GET | Anonymous/customer/admin access checked | 401 / 403 / 200 |
| `/api/admin/users/{id}` | PATCH | Admin disable and subsequent token rejection checked | 200 / 401 |
| `/api/admin/orders/{id}/status` | PATCH | Valid progression, invalid skip, cancel, no-op repeat, reopening, and shipped-order cancellation checked | 200 / 409 |

**Not covered by the automated test:** deleting individual cart items, clearing a cart, deleting addresses, admin order detail GET, expiry of JWTs, live CORS/browser behavior, and requests against a real MySQL server.

## 4. Database Audit

- **Tables present in migrations:** `users`, `categories`, `products`, `carts`, `cart_items`, `wishlist_items`, `comparison_items`, `addresses`, `orders`, and `order_items`.
- **Constraints reviewed:** unique user email, one cart per user, unique cart/product and user/product pairs, order public ID, product stock/price checks, positive cart/order item quantities, and foreign keys.
- **Relationships reviewed:** user-to-cart/address/order; category-to-product; cart-to-cart-item; product-to-cart/wishlist/comparison; order-to-user/order-item; optional order-item-to-product.
- **History preservation:** product/category deletion in services is soft deletion. Order-item product FK uses `ON DELETE SET NULL` while retaining product name and purchase price. Orders reference users without cascade deletion; address and wishlist/comparison rows cascade with user deletion.
- **Actual MySQL verification:** Not performed. Test profile disables Flyway and uses generated H2 schema, so this does not prove that the migration SQL applies cleanly to the configured MySQL version.

## 5. Security Audit

- Passwords are encoded with BCrypt; registration always creates a `CUSTOMER`, including when the request contains a forged role.
- JWTs are signed, have an expiry, require a configured secret of at least 32 characters, and the filter reloads enabled users and roles from the database.
- Admin routes require `ADMIN`; customer ownership checks return not-found for another user's addresses/orders. Invalid bearer token and unauthenticated protected-route behavior were tested.
- CSRF is disabled with stateless bearer-token auth; CORS is origin-allowlisted. Error responses hide unexpected internal exceptions while server logs retain details.
- **Not verified:** expired-token behavior, browser CORS, deployment secret/environment configuration, rate limiting, password-reset security, and production MySQL grants. No payment gateway or payment-verification implementation exists.
- Default datasource/admin values in `application.properties` are development fallbacks; production must explicitly provide secure environment values and must not use a root DB account.

## 6. Integration Testing

- Authentication and selected admin dashboard/order/user screens call live API endpoints.
- Homepage/product list/product details still use bundled sample catalog data.
- Cart, wishlist, customer checkout/order history/cancellation, and parts of profile/address handling remain localStorage-only.
- Admin product listing/editing is localStorage-backed; it does not persist product CRUD through the backend.
- The front and backend shipping totals differ. No browser-based journey or live data-persistence test was run.

## 7. Automated Test Results

| Suite | Total | Passed | Failed | Skipped |
|---|---:|---:|---:|---:|
| Maven test suite | 3 | 3 | 0 | 0 |

Command: `.\mvnw.cmd test -q` from `cartnova-backend`, on Java 25.0.4. The tests use in-memory H2.

Frontend syntax/browser tests were **not run**: Node.js is unavailable in the environment, and no frontend test/package manifest was found.

## 8. Files Modified

- [OrderService.java](./cartnova-backend/src/main/java/com/cartnova/backend/service/OrderService.java) — reject unavailable online checkout; constrain order status transitions and cancellation.
- [ApiVerificationTest.java](./cartnova-backend/src/test/java/com/cartnova/backend/ApiVerificationTest.java) — cover payment rejection, cart preservation, valid/invalid transitions, and stock restoration.
- [checkout.html](./frontend/checkout.html) — disable the placeholder online payment option and explain why.
- [checkout.js](./frontend/js/checkout.js) — prevent demo checkout from presenting an unpaid method as paid.

The Java target is already set to 25 in [pom.xml](./cartnova-backend/pom.xml) from the preceding runtime-upgrade task.

## 9. Remaining Issues

1. Connect the storefront catalog, cart, wishlist, checkout, customer orders, and profile/address screens to the existing backend APIs; remove sample/localStorage substitutes where persistent data is expected.
2. Connect admin product and category management to secured backend CRUD endpoints.
3. Implement a customer cancellation endpoint with the same backend state rules, or remove the local-only cancellation affordance.
4. Add staff authorization/API support and password reset only if those features are required; the current UI alone does not provide these capabilities.
5. Add a real payment provider and server-side payment verification before enabling online checkout.
6. Align shipping, discount, tax, and total calculations between browser and backend.
7. Run Flyway and end-to-end tests against a disposable MySQL instance and add browser tests once tooling is available.
8. Consider a stable DTO representation for product page responses.

## 10. Final Project Status

**Partially functional.** The backend's tested API workflows pass against H2, but the customer storefront is not functionally integrated end-to-end with the database. CartNova is **not ready for staging** until the frontend/API gaps are addressed and migrations and user journeys are verified against an isolated MySQL environment. This report does not claim production readiness.
