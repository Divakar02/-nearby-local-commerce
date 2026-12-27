 <div align="center">

# NEARBY

### Your Neighbourhood. Digitally Connected.

**Discover Local. Support Local.**

A smarter way to discover products, compare prices, and connect with businesses around you.

[![React](https://img.shields.io/badge/React-19-149ECA?style=for-the-badge&logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

<br/>

**A local commerce discovery platform built to bring neighbourhood businesses into the digital world.**

</div>

---

## ✦ Overview

**Nearby** is a local commerce discovery platform designed to bridge the gap between customers and existing neighbourhood businesses.

Finding a product shouldn't mean visiting multiple shops, making endless phone calls, or relying on guesswork about availability and pricing.

Nearby aims to make local shopping more discoverable, transparent, and convenient by connecting customers with nearby retailers through a unified digital experience.

Customers can discover products, explore local stores, compare prices, check availability, and connect directly with vendors.

At the same time, independent businesses gain an opportunity to establish their digital presence, showcase their products, attract new customers, and grow beyond their traditional geographical reach.

> We don't replace local businesses. We empower them to grow.

## ✦ The Vision

Traditional local businesses often have excellent products and competitive prices, but limited digital visibility.

Customers, meanwhile, may not know which nearby stores stock the products they need.

Nearby aims to solve both sides of this problem.

| For Customers | For Local Businesses |
|---|---|
| Discover products nearby | Establish a digital storefront |
| Compare prices across shops | Reach more potential customers |
| Explore multiple categories | Showcase products and offers |
| Check stock availability | Receive customer enquiries |
| Connect directly with vendors | Improve digital visibility |
| Discover better local options | Grow beyond walk-in traffic |

## ✦ Core Features

### 🔎 Smart Product Discovery
Discover products across multiple categories using a unified search experience.

### 📍 Location-Based Discovery
Explore products and businesses based on geographical proximity and neighbourhood availability.

### ⚖️ Local Price Comparison
Compare the prices of the same product across multiple nearby retailers.

### 📦 Stock Availability
View product availability indicators and inventory update timestamps to make more informed shopping decisions.

### 🏪 Digital Storefronts
Give local businesses an online identity with business information, product catalogues, offers, and customer-facing profiles.

### 🤝 Direct Vendor Connections
Connect customers directly with local retailers through enquiries, contact options, WhatsApp, and reservation workflows.

### 🔔 Nearby Request
Request products that are not currently discoverable on the platform.

### ❤️ Favourites and Price Watch
Save products and stores and explore future price-tracking and restock notification capabilities.

### 📊 Vendor Insights
Provide businesses with visibility into product engagement, customer enquiries, and storefront performance.

## ✦ Explore the Platform

Nearby is designed around three connected experiences.

| Experience | Purpose |
|---|---|
| **Customer** | Discover products, compare prices, explore shops, and connect with vendors. |
| **Vendor** | Manage a digital storefront, showcase products, and receive enquiries. |
| **Administrator** | Manage businesses, listings, categories, verification, and platform activity. |

## ✦ Supported Categories

Nearby is envisioned as a multi-category discovery platform rather than a grocery-only application.

- Electronics and Accessories
- Mobile Phones and Accessories
- Fashion and Clothing
- Footwear
- Groceries and Daily Essentials
- Home and Kitchen
- Furniture and Appliances
- Beauty and Personal Care
- Stationery and Books
- Sports and Fitness
- Hardware and Electrical Supplies
- Automobile Accessories
- Gifts and Lifestyle
- Other Local Businesses

## ✦ How Nearby Works

```mermaid
flowchart TD
    A["Customer opens Nearby"] --> B["Searches for a product"]
    B --> C["Nearby discovers matching local listings"]
    C --> D["Compare price, distance and availability"]
    D --> E["Explore the selected store"]
    E --> F["Contact / Enquire / Reserve"]
    F --> G["Customer connects with the vendor"]
    G --> H["Vendor fulfils the request"]
```

**The principle is simple:** Customers discover. Vendors connect. Local businesses grow.

## ✦ Business Philosophy

Nearby follows a vendor-first approach.

It is designed as a discovery and customer-acquisition platform, not a conventional inventory-owning e-commerce retailer.

- Existing businesses retain ownership of their inventory.
- Vendors control their own prices and product availability.
- Vendors remain responsible for accepting and fulfilling customer requests.
- Customers can connect directly with businesses.
- Reserve-and-collect workflows can simplify local shopping.
- Optional shop-managed or partner delivery can be explored as the platform evolves.

Nearby's purpose is to strengthen the existing local retail ecosystem through technology.

## ✦ Technology Stack

The current project is built using a modern frontend development stack.

| Technology | Purpose |
|---|---|
| React 19 | Component-based user interface |
| TypeScript | Type-safe development |
| Vite | Development server and build tooling |
| Tailwind CSS 4 | Styling and responsive layouts |
| Lucide React | Interface icons |
| Google GenAI SDK | AI integration dependency |

## ✦ Getting Started

Follow these instructions to run the project locally.

### Prerequisites

Make sure you have installed:

- [Node.js](https://nodejs.org/)
- npm
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/Divakar02/-nearby-local-commerce.git
```

### 2. Navigate to the Project

```bash
cd -nearby-local-commerce
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

If your local setup requires environment variables, use the example file as a reference.

```bash
cp .env.example .env
```

Add the required values to your local `.env` file. Never commit private API keys or credentials.

### 5. Start the Development Server

```bash
npm run dev
```

Open the local URL displayed in your terminal to explore the application.

### 6. Build for Production

```bash
npm run build
```

To preview the production build:

```bash
npm run preview
```

## ✦ Project Structure

```text
-nearby-local-commerce/
│
├── design/              # Design assets and references
├── src/                 # Application source code
├── .env.example         # Example environment configuration
├── .gitignore
├── index.html
├── metadata.json
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

## ✦ Development Roadmap

Nearby is envisioned as an evolving platform.

- [x] Initial product concept and vision
- [x] Repository and development environment
- [ ] Customer discovery experience
- [ ] Location-based product discovery
- [ ] Product comparison interface
- [ ] Digital vendor storefronts
- [ ] Vendor management dashboard
- [ ] Administrative dashboard
- [ ] Nearby Request
- [ ] Price Watch and Restock Alerts
- [ ] Real-time inventory integrations
- [ ] Business analytics
- [ ] Backend and database integration
- [ ] Production deployment and scalability

*Roadmap items represent planned development milestones and should not be interpreted as completed functionality.*

## ✦ Project Status

**Development Stage:** Prototype / Active Development

Nearby is currently being developed as a product prototype to demonstrate the platform's concept, user experience, and core workflows.

Sample listings and inventory information used in the prototype are demonstration data. Live inventory verification, persistent accounts, transactions, and other production capabilities will require further implementation.

## ✦ Contributors

Built with curiosity, collaboration, and a shared vision for empowering local businesses.

<table>
  <tr>
    <td align="center">
      <a href="https://www.linkedin.com/in/divakar-ejilan/">
        <strong>Divakar Ejilan</strong>
      </a>
      <br/>
      Product Concept · Development
      <br/>
      <a href="https://www.linkedin.com/in/divakar-ejilan/">LinkedIn ↗</a>
    </td>
    <td align="center">
      <a href="https://www.linkedin.com/in/sachinuxops/">
        <strong>Sachin Prabakaran</strong>
      </a>
      <br/>
      Collaboration · Development
      <br/>
      <a href="https://www.linkedin.com/in/sachinuxops/">LinkedIn ↗</a>
    </td>
  </tr>
</table>

## ✦ Our Mission

We believe every neighbourhood business deserves a place in the digital economy.

Technology should not only make shopping easier; it should also create opportunities for the businesses that make our neighbourhoods thrive.

**Nearby is more than finding what's around you. It's about bringing your neighbourhood closer.**

<div align="center">

### NEARBY

**Your Neighbourhood. Digitally Connected.**

*Discover Local. Support Local.*

</div>

---

<div align="center">

If you believe in empowering local businesses through technology, consider giving this project a ⭐.

</div>
