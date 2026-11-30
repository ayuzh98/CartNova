# 🛒 CartNova

<div align="center">

<img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=700&size=28&pause=1000&color=00BFFF&center=true&vCenter=true&width=700&lines=Welcome+to+CartNova;Smart+and+Simple+Shopping;Your+Modern+E-Commerce+Experience" alt="Typing SVG" />

### Built for Smart and Simple Shopping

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
│   ├── login.html
│   ├── register.html
│   ├── profile.html
│   ├── orders.html
│   ├── wishlist.html
│   ├── compare.html
│   ├── css/
│   ├── js/
│   └── assets/
│
├── cartnova-backend/
│   ├── src/
│   └── pom.xml
│
└── README.md
```

*Adjust this structure to match the actual repository.*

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

## ⚙️ Installation & Setup

### 1. Clone Repository

```bash
git clone https://github.com/ayuzh98/CartNova.git
cd CartNova
```

### 2. Frontend

Open the `frontend` folder using VS Code and run `index.html` with Live Server.

### 3. Backend

Requirements:
- Java 21
- Maven
- MySQL

```bash
cd cartnova-backend
mvn clean install
mvn spring-boot:run
```

### 4. Database

Create your MySQL database and configure the backend connection using environment variables.

```properties
spring.datasource.url=${DB_URL}
spring.datasource.username=${DB_USERNAME}
spring.datasource.password=${DB_PASSWORD}
```

Never upload real passwords or secret keys to GitHub.

## 🌐 Live Preview

<div align="center">

<a href="https://cartnova-rho.vercel.app/index.html">
  <img src="https://img.shields.io/badge/Visit-CartNova%20Website-00BFFF?style=for-the-badge&logo=vercel&logoColor=white" />
</a>

</div>

## 🚀 Future Enhancements

- Online Payment Gateway
- Advanced Product Recommendations
- Real-Time Order Tracking
- Email Notifications
- Inventory Analytics
- Enhanced Security
- Automated Testing

## 👥 Development Team

Developed collaboratively by a team of three members as a college project.

## 📊 GitHub Statistics

<div align="center">

<img src="https://github-readme-stats.vercel.app/api?username=ayuzh98&show_icons=true&theme=tokyonight&hide_border=true" height="160" />

<img src="https://github-readme-stats.vercel.app/api/top-langs/?username=ayuzh98&layout=compact&theme=tokyonight&hide_border=true" height="160" />

</div>

---

<div align="center">

<img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=20&pause=1000&color=00BFFF&center=true&vCenter=true&width=600&lines=Thank+You+for+Visiting+CartNova!;Built+for+Smart+and+Simple+Shopping+%F0%9F%9B%92" />

**Made with ❤️ by Team CartNova**

</div>
