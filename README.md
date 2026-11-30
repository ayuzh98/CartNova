<div align="center">

<h1>🛒 𝑪𝒂𝒓𝒕𝑵𝒐𝒗𝒂</h1>

<p><i>𝑩𝒖𝒊𝒍𝒕 𝒇𝒐𝒓 𝑺𝒎𝒂𝒓𝒕 𝒂𝒏𝒅 𝑺𝒊𝒎𝒑𝒍𝒆 𝑺𝒉𝒐𝒑𝒑𝒊𝒏𝒈</i></p>

</div>

<br>

<div align="center">

<h2>WELCOME TO CARTNOVA</h2>

</div>

<div align="center">

𝑩𝒖𝒊𝒍𝒕 𝒇𝒐𝒓 𝑺𝒎𝒂𝒓𝒕 𝒂𝒏𝒅 𝑺𝒊𝒎𝒑𝒍𝒆 𝑺𝒉𝒐𝒑𝒑𝒊𝒏𝒈

A modern full-stack e-commerce shopping platform designed to deliver a smooth, secure, and user-friendly shopping experience.

<p>
  <img src="https://img.shields.io/badge/Project-CartNova-00BFFF?style=for-the-badge" />
  <img src="https://img.shields.io/badge/Status-Under%20Development-orange?style=for-the-badge" />
  <img src="https://img.shields.io/badge/Team-3%20Members-blue?style=for-the-badge" />
</p>

<p>
  <a href="https://cartnova-rho.vercel.app/index.html">🌐 Live Website</a> •
  <a href="https://github.com/ayuzh98/CartNova">💻 GitHub Repository</a>
</p>

</div>

---

## 📖 Table of Contents

- [About CartNova](#-about-cartnova)
- [Core Features](#-core-features)
- [Technology Stack](#-technology-stack)
- [System Architecture](#-system-architecture)
- [How CartNova Works](#-how-cartnova-works)
- [Project Structure](#-project-structure)
- [Backend API](#-backend-api)
- [Local Installation](#-local-installation)
- [Environment Variables](#-environment-variables)
- [Running and Testing](#-running-and-testing)
- [Database](#-database)
- [Deployment Notes](#-deployment-notes)
- [Current Project Status](#-current-project-status)
- [Roadmap](#-roadmap)
- [Development Team](#-development-team)

---

## ✨ About CartNova

**CartNova** is an e-commerce project with a static HTML/CSS/JavaScript storefront and a Spring Boot REST API. The frontend provides the complete customer, authentication, and admin interface, while the backend implements JWT security, catalog management, carts, wishlists, comparisons, addresses, checkout, orders, and administration.

The repository contains a responsive multi-page storefront, 22 HTML pages, reusable JavaScript modules, REST controllers, JPA entities, Flyway migrations, and automated tests.

> **Project status:** CartNova is under active development. The backend and test suite are implemented, but the frontend currently uses localStorage and mock/sample data for several customer and admin workflows. Live MySQL and frontend-to-backend integration require environment configuration.

---

## ⚡ Core Features

| Area | Available Features |
|---|---|
| **Customer account** | Registration, login, JWT session handling, profile updates, password changes, logout |
| **Catalog** | Product and category browsing, search, filters, sorting, product details |
| **Shopping cart** | Add, update, remove, and clear cart items |
| **Wishlist** | Save and remove favourite products |
| **Comparison** | Add, remove, and clear products in a comparison list |
| **Addresses** | Create, view, update, and delete customer delivery addresses |
| **Checkout** | Validate checkout details and create database-backed orders through the backend API |
| **Orders** | Order history, order details, and order tracking |
| **Admin** | Dashboard data, user management, order management, product and category APIs |
| **Security** | BCrypt password hashing, stateless JWT authentication, role-based authorization, and CORS controls |
| **API documentation** | Swagger UI and OpenAPI JSON |

---

## 🧰 Technology Stack

<div align="center">

### Frontend

<img src="https://skillicons.dev/icons?i=html,css,js" />

### Backend

<img src="https://skillicons.dev/icons?i=java,spring,maven" />

### Database & Tools

<img src="https://skillicons.dev/icons?i=mysql,git,github,vscode,idea,postman" />

</div>

| Layer | Technology |
|---|---|
| Frontend | HTML5, CSS3, vanilla JavaScript |
| Backend | Java, Spring Boot 4.1.1, Spring Security, Spring Data JPA |
| Database | MySQL 8.x; H2 is used for tests |
| Schema management | Flyway |
| Authentication | JSON Web Tokens (JWT), BCrypt |
| API documentation | SpringDoc OpenAPI / Swagger UI |
| Build tool | Maven Wrapper |

---

## 🏗️ System Architecture

```text
Browser / Static Frontend
        |
        | HTTP/JSON with optional Bearer JWT
        v
Spring Boot REST API (/api)
        |
        +-- Controllers
        +-- Services
        +-- JPA Repositories
        |
        v
MySQL Database
```

### Main backend packages

| Package | Responsibility |
|---|---|
| `controller` | REST endpoints and HTTP request mapping |
| `dto` | Request and response models |
| `entity` | JPA database entities |
| `repository` | Spring Data database access |
| `service` | Business logic and validation |
| `security` | JWT creation/filtering and authenticated user access |
| `config` | Security, CORS, datasource, and admin bootstrap configuration |
| `exception` | Standard API error handling |

---

## 🔄 How CartNova Works

<div align="center">

```mermaid
flowchart TD
    A([🏠 Home Page]) --> B[🛍️ Browse Products]
    B --> C[📄 Product Details]
    C --> D{Logged In?}
    D -->|No| E[🔐 Login / Register]
    E --> C
    D -->|Yes| F[🛒 Add to Cart]
    F --> G[💳 Checkout]
    G --> H[📦 Place Order]
    H --> I([✅ Order History])
```

</div>

### Authentication flow

1. The customer registers or logs in.
2. The backend returns a JWT and user details.
3. Protected frontend requests send `Authorization: Bearer <token>`.
4. `JwtAuthenticationFilter` validates the token.
5. Spring Security authorizes the request according to the user's role.
6. The API returns an error or the requested resource.

---

## 📂 Project Structure

```text
CartNova/
├── frontend/
│   ├── index.html
│   ├── products.html
│   ├── product-details.html
│   ├── cart.html
│   ├── checkout.html
│   ├── order-confirmation.html
│   ├── order-details.html
│   ├── orders.html
│   ├── login.html
│   ├── register.html
│   ├── forgot-password.html
│   ├── profile.html
│   ├── wishlist.html
│   ├── compare.html
│   ├── admin-login.html
│   ├── staff-login.html
│   ├── 404.html
│   ├── admin/
│   │   ├── dashboard.html
│   │   ├── orders.html
│   │   ├── products.html
│   │   └── users.html
│   ├── css/
│   │   ├── style.css
│   │   ├── responsive.css
│   │   └── admin.css
│   ├── js/
│   │   ├── api.js
│   │   ├── app.js
│   │   ├── auth.js
│   │   ├── cart.js
│   │   ├── checkout.js
│   │   ├── data.js
│   │   ├── features.js
│   │   ├── orders.js
│   │   ├── products.js
│   │   ├── profile.js
│   │   ├── admin.js
│   │   └── stage4.js
│   └── assets/
│
├── cartnova-backend/
│   ├── Dockerfile
│   ├── .dockerignore
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/com/cartnova/
│   │   │   └── resources/
│   │   │       ├── application.properties
│   │   │       ├── application.properties.example
│   │   │       ├── application-test.properties
│   │   │       └── db/migration/
│   │   └── test/
│   │       ├── java/com/cartnova/
│   │       └── resources/
│   ├── mvnw
│   ├── mvnw.cmd
│   └── pom.xml
│
├── AUDIT_REPORT.md
└── README.md
```

---

## 🔌 Backend API

The backend base URL is `http://localhost:8080/api`.

| Group | Main endpoints | Access |
|---|---|---|
| Health | `GET /api/health`, `GET /actuator/health` | Public |
| Authentication | `POST /api/auth/register`, `POST /api/auth/login`, `GET/PATCH /api/auth/me`, `POST /api/auth/password` | Register/login public; profile protected |
| Products | `GET /api/products/**`, `POST/PUT/DELETE /api/products/**` | Read public; write admin |
| Categories | `GET /api/categories/**`, `POST/PUT/DELETE /api/categories/**` | Read public; write admin |
| Cart | `GET /api/cart`, `POST /api/cart/items`, `PUT/DELETE /api/cart/items/**`, `DELETE /api/cart` | Authenticated |
| Wishlist | `GET /api/wishlist`, `POST /api/wishlist`, `DELETE /api/wishlist/{productId}` | Authenticated |
| Comparison | `GET /api/compare`, `POST /api/compare`, `DELETE /api/compare/{productId}`, `DELETE /api/compare` | Authenticated |
| Addresses | `GET/POST /api/addresses`, `GET/PUT/DELETE /api/addresses/{id}` | Authenticated |
| Orders | `POST /api/checkout`, `GET /api/orders`, `GET /api/orders/{id}`, `GET /api/orders/{id}/tracking` | Authenticated |
| Admin | `GET /api/admin/dashboard`, `/api/admin/users`, `/api/admin/orders/**` | Admin |

API documentation is available after startup:

- Swagger UI: `http://localhost:8080/swagger-ui.html`
- OpenAPI JSON: `http://localhost:8080/v3/api-docs`

---

## ⚙️ Local Installation

### Prerequisites

- Git
- Java 21 (matching the project POM and Docker image)
- Maven Wrapper (included)
- MySQL 8.0 or later
- VS Code with Live Server, or another static HTTP server

### 1. Clone the repository

```bash
git clone https://github.com/ayuzh98/CartNova.git
cd CartNova
```

### 2. Configure MySQL

Create a database and an application-specific MySQL user:

```sql
CREATE DATABASE cartnova_db;
CREATE USER 'cartnova_app'@'localhost' IDENTIFIED BY 'replace-with-a-strong-password';
GRANT ALL PRIVILEGES ON cartnova_db.* TO 'cartnova_app'@'localhost';
FLUSH PRIVILEGES;
```

Flyway applies migrations `V1` through `V7` automatically when the backend starts.

### 3. Configure and start the backend

Windows PowerShell:

```powershell
cd cartnova-backend
$env:DB_URL="jdbc:mysql://localhost:3306/cartnova_db?createDatabaseIfNotExist=true&useSSL=false&allowPublicKeyRetrieval=true&characterEncoding=utf8&serverTimezone=UTC"
$env:DB_USERNAME="cartnova_app"
$env:DB_PASSWORD="replace-with-a-strong-password"
$env:JWT_SECRET="replace-with-a-long-random-string-of-at-least-32-characters"
$env:ADMIN_PASSWORD="replace-with-a-local-admin-password"

.\mvnw.cmd spring-boot:run
```

macOS/Linux:

```bash
cd cartnova-backend
export DB_URL="jdbc:mysql://localhost:3306/cartnova_db?createDatabaseIfNotExist=true&useSSL=false&allowPublicKeyRetrieval=true&characterEncoding=utf8&serverTimezone=UTC"
export DB_USERNAME="cartnova_app"
export DB_PASSWORD="replace-with-a-strong-password"
export JWT_SECRET="replace-with-a-long-random-string-of-at-least-32-characters"
export ADMIN_PASSWORD="replace-with-a-local-admin-password"

./mvnw spring-boot:run
```

The backend runs at `http://localhost:8080` by default.

### 4. Serve the frontend

Open the `frontend` folder in VS Code and use **Live Server**, or start any static HTTP server that serves the folder. Do not open HTML files directly with `file://` because browser URL and API behavior can be unreliable.

The default frontend API URL is:

```text
http://localhost:8080/api
```

Update `frontend/js/api.js` if your backend runs on another host or port.

---

## 🔐 Environment Variables

| Variable | Required | Purpose |
|---|---:|---|
| `PORT` | No | Backend server port; default `8080` |
| `DB_URL` | Yes | MySQL JDBC connection URL |
| `DB_USERNAME` | Yes | Database application username |
| `DB_PASSWORD` | Yes | Database application password |
| `JWT_SECRET` | Yes | JWT signing secret; use at least 32 characters |
| `JWT_EXPIRATION_MS` | No | Token lifetime; default `86400000` (24 hours) |
| `CORS_ORIGINS` | No | Comma-separated allowed frontend origins |
| `ADMIN_EMAIL` | No | Bootstrap admin email |
| `ADMIN_PASSWORD` | Yes for admin setup | Bootstrap admin password |
| `ADMIN_NAME` | No | Bootstrap admin display name |

Never commit real database passwords or JWT secrets.

---

## 🧪 Running and Testing

### Build the backend

```bash
cd cartnova-backend
./mvnw clean install
```

Windows:

```powershell
cd cartnova-backend
.\mvnw.cmd clean install
```

### Run tests only

```bash
cd cartnova-backend
./mvnw test
```

The test suite uses an isolated H2 database and includes application startup, API verification, and MySQL URL normalization tests.

### Check backend health

```bash
curl http://localhost:8080/api/health
curl http://localhost:8080/actuator/health
```

---

## 🗄️ Database

CartNova's Flyway migrations define these main areas:

| Migration | Database Domain |
|---|---|
| V1 | Users and roles |
| V2 | Categories and products |
| V3 | Carts and cart items |
| V4 | Wishlist and product comparison |
| V5 | Customer addresses |
| V6 | Orders and order items |
| V7 | Seed categories and products |

The backend uses JPA with `ddl-auto=validate`, so the entity model must match the migrated database schema.

---

## 🌐 Deployment Notes

The live frontend link is hosted on Vercel, while the backend can be deployed on a Java-compatible platform. Before a production deployment:

1. Deploy MySQL and run all Flyway migrations.
2. Configure database, JWT, admin, CORS, and port variables on the backend host.
3. Set `CORS_ORIGINS` to the deployed frontend origin.
4. Update `BASE_URL` in `frontend/js/api.js`.
5. Set `USE_MOCK` appropriately for live API integration.
6. Replace placeholder SEO domains in `sitemap.xml` and `robots.txt`.
7. Add real frontend assets and configure an error fallback for remote product images.

For a Render Docker deployment, set the root directory to `cartnova-backend` and leave the build and start commands blank. Spring Boot listens on Render's `PORT` environment variable (default `8080`). Use `/actuator/health` as the health check path; `/healthz` is not configured. Configure `DB_URL`, `DB_USERNAME`, `DB_PASSWORD`, `JWT_SECRET` (at least 32 characters), and `ADMIN_PASSWORD` as service environment variables. Keep MySQL on a separate persistent database service; Render's free web instances do not provide persistent disks.

Do not upload `.env` files or credentials to GitHub.

---

## 📊 Current Project Status

### Implemented

- Spring REST API with JWT authentication
- BCrypt password storage
- Public catalog endpoints
- Protected customer cart, wishlist, comparison, address, and order APIs
- Admin dashboard and role authorization
- Flyway migrations and seed catalog
- Swagger/OpenAPI documentation
- Responsive frontend pages and styles
- Automated backend tests

### Still in progress

- Full frontend migration from localStorage/mock data to live REST APIs
- Real MySQL production verification
- Customer order cancellation
- Forgot-password/reset flow
- Staff role and staff API
- Product review system
- Real payment-provider integration
- Complete deployment configuration

For the detailed evidence and audit of the repository, see [AUDIT_REPORT.md](AUDIT_REPORT.md).

---

## 🚀 Roadmap

- Complete live frontend and backend integration
- Add secure payment gateway processing
- Add customer and staff order cancellation workflows
- Add product reviews and ratings
- Implement secure password reset
- Add real-time order status updates
- Add email notifications
- Add inventory and sales analytics
- Add pagination and server-side search
- Add automated frontend and end-to-end tests
- Add Docker and cloud deployment configurations

---

## 👥 Development Team

Developed collaboratively by a team of three members as a college project.

<div align="center">

<a href="https://cartnova-rho.vercel.app/index.html">
  <img src="https://img.shields.io/badge/Visit-CartNova%20Website-00BFFF?style=for-the-badge&logo=vercel&logoColor=white" />
</a>

<br><br>

**Thank You for Visiting CartNova — Built for Smart and Simple Shopping**

**Made with ❤️ by Team CartNova**

</div>
