
<div align="center">

<h1>🛒 𝑪𝒂𝒓𝒕𝑵𝒐𝒗𝒂</h1>

<p><i>𝑩𝒖𝒊𝒍𝒕 𝒇𝒐𝒓 𝑺𝒎𝒂𝒓𝒕 𝒂𝒏𝒅 𝑺𝒊𝒎𝒑𝒍𝒆 𝑺𝒉𝒐𝒑𝒑𝒊𝒏𝒈</i></p>

</div>

<br>

</div>
<div align="center">

<img src="https://readme-typing-svg.demolab.com?font=Orbitron&weight=800&size=55&duration=1200&pause=500&color=00BFFF&center=true&vCenter=true&width=900&height=100&lines=WELCOME+TO+CARTNOVA;CARTNOVA+%F0%9F%9B%92" alt="Welcome to CartNova Animation" />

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

## ✨ About CartNova

CartNova is a full-stack online shopping platform built to provide customers with an intuitive shopping experience.

It includes product discovery, authentication, cart management, wishlist, checkout, order management, and dedicated admin and staff functionality.

## ⚡ Features

| Module | Features |
|---|---|
| 👤 Customer | Registration, Login, Profile |
| 🛍️ Shopping | Products, Search, Filters, Sorting |
| 🛒 Cart | Add, Remove, Update Quantity |
| ❤️ Wishlist | Save Favourite Products |
| ⚖️ Compare | Compare Products |
| 📦 Orders | Checkout, Order History |
| ⭐ Reviews | Product Ratings and Reviews |
| 🛠️ Admin | Dashboard, Products, Categories |
| 👨‍💼 Staff | Role-Based Management |

## 🧰 Tech Stack

<div align="center">

### Frontend

<img src="https://skillicons.dev/icons?i=html,css,js" />

### Backend

<img src="https://skillicons.dev/icons?i=java,spring,maven" />

### Database & Tools

<img src="https://skillicons.dev/icons?i=mysql,git,github,vscode,idea,postman" />

</div>

## 📂 Project Structure

```text
CartNova/
│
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
└── README.md
```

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

## 🏗️ Project Overview

CartNova is a modern full-stack e-commerce web application developed to simplify online shopping through an intuitive interface, organized product management, and a reliable backend architecture.

The platform is designed around three primary user roles: Customers, Staff, and Administrators. Each role has specific functionality and permissions to ensure an organized shopping and management experience.

The application follows a frontend-backend architecture where the frontend communicates with backend REST APIs, while the backend handles business logic, authentication, data processing, and database operations.

### 🎯 Project Objectives

- Develop a complete online shopping platform with an easy-to-use interface.
- Provide customers with a convenient product discovery and purchasing experience.
- Implement secure user authentication and role-based authorization.
- Enable efficient product, category, inventory, and order management.
- Maintain organized and persistent application data using MySQL.
- Build a scalable backend architecture using Java and Spring Boot.
- Provide a responsive experience across desktop, tablet, and mobile devices.

---

## 🧩 Core Modules

### 1. 🛍️ Product Discovery and Shopping

The shopping module allows customers to explore available products and make informed purchasing decisions.

- Browse products across different categories.
- View detailed product information.
- Search products by name and relevant keywords.
- Filter products according to available criteria.
- Sort products based on price and other attributes.
- View product images, descriptions, and pricing.
- Compare different products.
- Access product reviews and ratings.

### 2. 👤 User Authentication and Account Management

The authentication module manages customer accounts and provides secure access to platform features.

- New customer registration.
- Existing customer login.
- Secure password handling.
- User profile management.
- Authentication and session management.
- Role-based access control.
- Logout functionality.
- Input validation and error handling.

### 3. 🛒 Shopping Cart and Wishlist

The cart and wishlist modules improve the overall shopping experience.

**Shopping Cart**
- Add products to the cart.
- Remove products from the cart.
- Update product quantities.
- Calculate item totals.
- Display the order subtotal.

**Wishlist**
- Save favourite products.
- Remove products from the wishlist.
- Manage saved items.
- Move towards purchasing saved products.

### 4. 💳 Checkout and Order Management

The checkout module manages the purchasing workflow.

- Review selected products.
- Verify quantities and pricing.
- Manage delivery address information.
- Calculate the order total.
- Submit orders through the backend.
- Store order information in the database.
- View previous orders.
- Track order status according to implemented functionality.

Payment gateway integration is planned as a future enhancement.

### 5. ⭐ Product Reviews and Ratings

The review module allows customers to share their product experiences.

- Submit product reviews.
- Provide product ratings.
- Display available customer feedback.
- Validate review submissions.
- Manage inappropriate or invalid reviews through authorized administration.

### 6. 🛠️ Admin Dashboard

The administration module provides centralized management of the e-commerce platform.

- View dashboard statistics.
- Manage products and product information.
- Add, update, and remove categories.
- Manage customer accounts.
- Manage staff accounts and permissions.
- View and manage customer orders.
- Manage product reviews.
- Monitor inventory information.
- Access administrative operations through protected endpoints.

### 7. 👨‍💼 Staff Management

The staff module supports authorized operational activities.

- Dedicated staff authentication.
- Role-based permissions.
- Access to assigned management functions.
- Authorized product and inventory operations.
- Order management according to assigned permissions.

---

## 🏛️ System Architecture

CartNova follows a layered full-stack architecture.

```text
             CUSTOMER / ADMIN / STAFF
                       |
                       v
              FRONTEND APPLICATION
                HTML / CSS / JS
                       |
                       v
                  REST APIs
                       |
                       v
              SPRING BOOT BACKEND
                       |
          +------------+------------+
          |            |            |
          v            v            v
      CONTROLLER     SERVICE     SECURITY
          |            |            |
          +------------+------------+
                       |
                       v
               SPRING DATA JPA
                       |
                       v
                  HIBERNATE
                       |
                       v
                MYSQL DATABASE
```

### Architecture Responsibilities

| Layer | Responsibility |
|---|---|
| Frontend | User interface and interactions |
| Controller | Handles HTTP requests and responses |
| Service | Contains application business logic |
| Repository | Handles database operations |
| Entity | Represents database structures |
| DTO | Transfers structured application data |
| Security | Handles authentication and authorization |
| Database | Stores application information |

---

## 🧰 Technology Stack

### Frontend Technologies

- **HTML5:** Structures the website pages and content.
- **CSS3:** Provides styling, responsive layouts, transitions, and animations.
- **JavaScript:** Handles interactive functionality, form validation, and API communication.

### Backend Technologies

- **Java 21:** Core programming language for backend development.
- **Spring Boot 3.x:** Framework for building REST APIs and backend services.
- **Spring Web:** Handles HTTP requests and REST endpoints.
- **Spring Data JPA:** Simplifies database access.
- **Hibernate:** Object-relational mapping.
- **Spring Security:** Authentication and access control.
- **Maven:** Dependency management and project building.

### Database

- **MySQL:** Relational database for storing users, products, categories, carts, orders, reviews, and other application information.

### Development and Testing Tools

- Visual Studio Code
- IntelliJ IDEA
- Git and GitHub
- Postman
- Cursor / Codex
- MySQL Workbench

### Deployment Technologies

- **Vercel:** Frontend hosting.
- **Render:** Backend hosting through Docker.
- **Docker:** Containerization and deployment environment.

---

## ⚙️ Installation & Setup

Follow these instructions to download, configure, and run CartNova locally.

### 1. Prerequisites

Before starting, ensure the following tools are installed:

| Software | Requirement |
|---|---|
| Java JDK | 21 |
| Maven | Compatible with the project |
| MySQL Server | MySQL 8.x recommended |
| Git | Latest stable version |
| VS Code / IntelliJ IDEA | Latest stable version |
| Web Browser | Chrome, Edge, or Firefox |

Verify the installations:

```bash
java -version
mvn -version
git --version
```

### 2. Clone the Repository

Clone the project from GitHub:

```bash
git clone https://github.com/ayuzh98/CartNova.git
```

Navigate to the project directory:

```bash
cd CartNova
```

Open the project in VS Code:

```bash
code .
```

### 3. Frontend Setup

Navigate to the frontend directory:

```bash
cd frontend
```

Open the project using Visual Studio Code.

Run the `index.html` file using the Live Server extension.

Alternatively, use a local static web server to serve the frontend files.

The frontend should now be accessible through your local browser.

**Important:** If the frontend communicates with the backend, configure the API base URL to point to your local Spring Boot server.

### 4. Backend Setup

Navigate to the backend directory:

```bash
cd cartnova-backend
```

Build the project and download the required Maven dependencies:

```bash
mvn clean install
```

Start the Spring Boot application:

```bash
mvn spring-boot:run
```

By default, the backend can be accessed at:

```text
http://localhost:8080
```

The actual port depends on your application configuration.

### 5. MySQL Database Configuration

Start your MySQL server and create the database required by CartNova.

Example:

```sql
CREATE DATABASE cartnova;
```

Configure the database connection through environment variables.

Example `application.properties` configuration:

```properties
spring.datasource.url=${DB_URL}
spring.datasource.username=${DB_USERNAME}
spring.datasource.password=${DB_PASSWORD}

spring.datasource.driver-class-name=com.mysql.cj.jdbc.Driver

server.port=${PORT:8080}
```

Example local environment variable values:

```text
DB_URL=jdbc:mysql://localhost:3306/cartnova
DB_USERNAME=your_mysql_username
DB_PASSWORD=your_mysql_password
```

Make sure your actual configuration uses the same environment variable names.

**Security Notice:** Never upload database passwords, JWT secrets, private API keys, or production credentials to GitHub.

### 6. Docker Setup

CartNova's backend can be packaged into a Docker container for consistent deployment.

Check whether Docker is installed:

```bash
docker --version
```

Build the Docker image from the backend directory:

```bash
docker build -t cartnova-backend .
```

Run the container:

```bash
docker run -p 8080:8080 cartnova-backend
```

Configure the required database and security environment variables when running the container.

The backend must have access to a running MySQL database to perform database-dependent operations.

---

## 🌐 Deployment Architecture

CartNova uses a separated deployment architecture.

| Component | Platform | Purpose |
|---|---|---|
| Frontend | Vercel | Website hosting |
| Backend | Render | Spring Boot API hosting |
| Database | MySQL hosting provider | Persistent data storage |
| Containerization | Docker | Backend packaging |

### Live Preview

<div align="center">

<a href="https://cartnova-rho.vercel.app/index.html">
  <img src="https://img.shields.io/badge/EXPLORE-CARTNOVA-00BFFF?style=for-the-badge&logo=vercel&logoColor=white" />
</a>

<p><a href="https://cartnova-rho.vercel.app/index.html">Visit the CartNova Website</a></p>

<a href="https://github.com/ayuzh98/CartNova">
  <img src="https://img.shields.io/badge/VIEW-SOURCE%20CODE-black?style=for-the-badge&logo=github" />
</a>

</div>

### Deployment Workflow

```text
       GitHub Repository
               |
          +----+----+
          |         |
          v         v
       Vercel     Render
       Frontend   Backend
          |         |
          |         v
          |       Docker
          |         |
          |         v
          |      Spring Boot
          |         |
          +----+----+
               |
               v
          REST API
               |
               v
          MySQL Database
```

---

## 🔐 Security and Reliability

Security is an important part of CartNova's architecture.

The application is designed to incorporate:

- Password hashing instead of plain-text password storage.
- Authentication for protected application features.
- Role-based authorization for customer, staff, and administrator accounts.
- Backend validation of incoming requests.
- Centralized exception handling.
- Protected administrative APIs.
- Secure database configuration.
- Environment-based management of sensitive credentials.
- CORS configuration for frontend-backend communication.

All security controls should be verified through actual implementation and testing before production use.

---

## 🧪 Testing and Quality Assurance

Testing is essential to ensure that all major modules work correctly.

The following areas should be verified:

| Testing Area | Verification |
|---|---|
| Authentication | Registration, login, logout |
| Authorization | Customer, staff, admin permissions |
| Products | Listing, details, search, filtering |
| Cart | Add, remove, update quantity |
| Wishlist | Add and remove saved products |
| Checkout | Order submission and validation |
| Database | Data persistence and relationships |
| APIs | Request and response validation |
| Security | Unauthorized access prevention |
| Responsive UI | Desktop, tablet, mobile |
| Deployment | Frontend and backend connectivity |

Only mark features as completed after successful testing.

---

## 🚀 Future Enhancements

CartNova is designed with opportunities for further development and improvement.

### Planned Features

**1. Online Payment Integration**
- Integrate a secure payment gateway.
- Support different payment methods.
- Improve payment verification and order confirmation.

**2. Advanced Product Recommendations**
- Suggest relevant products based on customer interests.
- Implement personalized product recommendations.
- Explore machine learning-based recommendation systems.

**3. Real-Time Order Tracking**
- Provide improved order status updates.
- Introduce shipment tracking integration.
- Display order progress to customers.

**4. Email and Notification System**
- Send order confirmation emails.
- Provide account-related notifications.
- Notify customers about order updates.

**5. Advanced Inventory Management**
- Monitor stock availability.
- Introduce low-stock notifications.
- Improve inventory reporting.

**6. Analytics and Reporting**
- Generate sales reports.
- Analyze customer purchasing trends.
- Display product performance statistics.
- Improve administrative decision-making.

**7. Performance and Security Improvements**
- Optimize API response times.
- Improve database query performance.
- Expand automated testing.
- Strengthen application security.

---

## 👥 Development Team

CartNova is developed collaboratively by a team of three members as part of a college live project.

The project involves frontend development, backend engineering, database management, integration, and deployment.

**GitHub Repository:** [ayuzh98/CartNova](https://github.com/ayuzh98/CartNova)

---

<div align="center">

<img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=20&pause=1000&color=00BFFF&center=true&vCenter=true&width=650&lines=Thank+You+for+Exploring+CartNova!;Built+for+Smart+and+Simple+Shopping+%F0%9F%9B%92;Innovation+Meets+Convenience." alt="CartNova Typing Animation" />

### 🛒 CartNova

**Built for Smart and Simple Shopping.**

Made with ❤️ by Team CartNova

</div>
