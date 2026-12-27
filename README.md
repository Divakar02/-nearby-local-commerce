::: {align="center"}
# NEARBY

### Your Neighbourhood. Digitally Connected.

**A local-commerce discovery platform built to help neighbourhood
retailers get discovered --- and help customers find what they need
nearby.**

`<br/>`{=html}

[![React](https://img.shields.io/badge/React-19-149ECA?style=for-the-badge&logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-7-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind
CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

`<br/>`{=html}

[Explore the
Repository](https://github.com/Divakar02/-nearby-local-commerce) ·
[Report an
Issue](https://github.com/Divakar02/-nearby-local-commerce/issues)
:::

------------------------------------------------------------------------

## The idea

Local stores have products, inventory and customers --- but often lack
the digital visibility that large commerce platforms enjoy.

**Nearby is designed to bridge that gap.**

Instead of building dark stores or replacing neighbourhood retailers,
Nearby gives existing businesses a digital storefront where customers
can discover nearby shops, explore products, compare listed prices,
check stock updates and reserve items for in-store pickup.

The principle is simple:

> **Bring customers to local businesses. Don't replace the businesses
> that already serve them.**

Nearby is being developed as a local-commerce discovery and engagement
platform, with a focus on independent retailers and neighbourhood-level
shopping.

## Why Nearby?

  -----------------------------------------------------------------------
  Traditional local shopping          The Nearby approach
  ----------------------------------- -----------------------------------
  Customers visit multiple shops to   Discover products and stores from
  find an item.                       one interface.

  Product and price information is    Compare available local listings
  difficult to compare.               and prices.

  Small retailers have limited online Give local vendors a digital
  visibility.                         storefront.

  Customers may travel without        Show stock information and its
  knowing availability.               last-updated status.

  Customer enquiries happen shop by   Let customers send product requests
  shop.                               to participating vendors.
  -----------------------------------------------------------------------

## What the prototype includes

### Customer experience

-   **Neighbourhood discovery** --- browse stores associated with a
    selected neighbourhood.
-   **Product search** --- search across product names, brands,
    categories, tags and shop information.
-   **Category browsing** --- explore categories such as Electronics,
    Stationery, Home & Kitchen, Clothing, Groceries, Furniture,
    Hardware, Beauty and Sports.
-   **Map view** --- access a map-oriented store discovery screen.
-   **Product comparison** --- compare local product listings and
    prices.
-   **Stock freshness indicators** --- view stock verification and
    update information where provided.
-   **Reserve for pickup** --- create a reservation and choose a pickup
    window.
-   **Pay at the counter** --- the intended flow keeps payment at the
    physical store rather than introducing a central checkout.
-   **Product requests** --- ask participating vendors for an item that
    is not currently listed.
-   **Saved items and stores** --- keep track of favourites.
-   **Customer profile and storefront views** --- navigate
    customer-facing account and shop pages.

### Vendor experience

-   **Vendor dashboard** --- view store-level operational information
    and activity indicators.
-   **Catalogue management** --- add and manage product listings.
-   **Inventory updates** --- update prices, stock quantities and
    verification status.
-   **Reservation handling** --- review reservations and update pickup
    status.
-   **Customer requests** --- respond to product availability enquiries.
-   **Vendor onboarding** --- access a dedicated onboarding flow.
-   **Growth tools** --- manage promotional or sponsored offer entries.

### Experience and interface

-   Responsive customer and vendor interfaces.
-   Light and dark themes.
-   Neighbourhood-aware browsing.
-   Persistent prototype state using browser local storage.
-   Toast feedback for key interactions.

> **Prototype note:** This repository currently represents a product
> prototype. It uses seeded sample stores and product data, with
> browser-local persistence for interactive flows. Stock timestamps,
> store counts, dashboard figures and other sample values should not be
> interpreted as verified live business data. Production integrations,
> live inventory synchronisation, authentication, payments and delivery
> operations require separate implementation.

## Product philosophy

Nearby is **not another quick-commerce dark-store model**.

-   No company-owned dark stores are required by the concept.
-   Existing local retailers remain the sellers.
-   Vendors retain their physical storefronts and fulfilment operations.
-   Customers discover and reserve; participating stores prepare orders
    for pickup.
-   The platform aims to increase the discoverability and customer reach
    of neighbourhood businesses.

The longer-term opportunity is to build a digital layer for local
commerce --- connecting nearby demand with existing local supply.

## Application structure

The app is organised around two experiences: customer-facing discovery
and vendor-facing store operations.

``` text
src/
├── components/       # Shared UI components and shells
├── context/          # Nearby application state and actions
├── data/             # Seed data, categories and formatting helpers
├── pages/            # Customer and vendor pages
├── types/            # Shared TypeScript models
├── App.tsx           # Application routing and mode selection
└── main.tsx          # React application entry point
```

### Main customer pages

`HomePage` · `OnboardingPage` · `CategoriesPage` · `MapPage` ·
`ProductDetailsPage` · `ComparisonPage` · `ReservePage` · `RequestPage`
· `StorefrontPage` · `ProfilePage`

### Main vendor pages

`VendorDashboardPage` · `VendorCataloguePage` · `VendorInventoryPage` ·
`VendorGrowthPage` · `VendorOnboardingPage`

## Technology stack

  Layer                             Technologies
  --------------------------------- ------------------------------------
  UI library                        React 19
  Language                          TypeScript
  Build tooling                     Vite
  Styling                           Tailwind CSS 4
  Icons                             Lucide React
  Client-side state                 React Context and Hooks
  Prototype persistence             Browser `localStorage`
  AI SDK dependency                 Google GenAI SDK (`@google/genai`)
  Supporting runtime dependencies   Express, dotenv

The repository includes a Gemini API key example in `.env.example`.
AI-backed functionality should only be considered active where it is
explicitly wired into the application. Never expose a private API key in
client-side code or commit real credentials.

## Getting started

### Prerequisites

-   Node.js (a current LTS release is recommended)
-   npm
-   Git

### 1. Clone the repository

``` bash
git clone https://github.com/Divakar02/-nearby-local-commerce.git
cd -nearby-local-commerce
```

### 2. Install dependencies

``` bash
npm install
```

### 3. Configure environment variables

Copy the example file:

``` bash
cp .env.example .env
```

Add valid values only if the relevant integration is being used:

``` env
GEMINI_API_KEY=your_gemini_api_key
APP_URL=http://localhost:3000
```

Do not commit `.env` or share private credentials.

### 4. Start the development server

``` bash
npm run dev
```

Open the local URL printed by Vite. The configured development port is
`3000`.

### 5. Create a production build

``` bash
npm run build
```

### 6. Preview the production build

``` bash
npm run preview
```

### Available scripts

  Command             Description
  ------------------- ------------------------------------------------
  `npm run dev`       Start the Vite development server on port 3000
  `npm run build`     Build the application for production
  `npm run preview`   Preview the production build
  `npm run lint`      Run TypeScript checks (`tsc --noEmit`)
  `npm run clean`     Remove generated `dist` and `server.js` files

## Current scope and roadmap

Nearby is being shaped as a practical platform for local discovery and
vendor enablement. The following are potential production milestones,
not claims that these capabilities are already deployed.

-   [ ] Vendor identity verification and secure authentication
-   [ ] Production database and hosted API
-   [ ] Live inventory updates from participating stores
-   [ ] Reliable geolocation and distance-based store discovery
-   [ ] Vendor onboarding and store approval workflow
-   [ ] Customer notifications for reservation and availability updates
-   [ ] Analytics based on real store and customer activity
-   [ ] Secure production deployment and monitoring
-   [ ] Optional delivery partnerships without operating dark stores

## Contributing

Contributions, feedback and ideas are welcome.

1.  Fork the repository.
2.  Create a feature branch: `git checkout -b feature/your-feature`.
3.  Make your changes and run the available checks.
4.  Commit your work: `git commit -m "Add: your feature"`.
5.  Push your branch and open a Pull Request.

For major changes, open an issue first to discuss the proposed
direction.

## Project contributors

::: {align="center"}
### Built with a shared vision for local commerce.

```{=html}
<table>
```
```{=html}
<tr>
```
```{=html}
<td align="center" width="50%">
```
`<a href="https://www.linkedin.com/in/divakar-ejilan/">`{=html}
`<strong>`{=html}Divakar Ejilan`</strong>`{=html} `</a>`{=html}
`<br/>`{=html} Project Contributor `<br/>`{=html}
`<a href="https://www.linkedin.com/in/divakar-ejilan/">`{=html}LinkedIn
↗`</a>`{=html}
```{=html}
</td>
```
```{=html}
<td align="center" width="50%">
```
`<a href="https://www.linkedin.com/in/sachinuxops/">`{=html}
`<strong>`{=html}Sachin Prabakaran`</strong>`{=html} `</a>`{=html}
`<br/>`{=html} Project Contributor `<br/>`{=html}
`<a href="https://www.linkedin.com/in/sachinuxops/">`{=html}LinkedIn
↗`</a>`{=html}
```{=html}
</td>
```
```{=html}
</tr>
```
```{=html}
</table>
```
:::

## License

No license has currently been specified for this repository. Unless a
license is added, standard copyright restrictions apply and reuse or
redistribution is not automatically permitted.

------------------------------------------------------------------------

::: {align="center"}
**NEARBY**

*Discover local. Support local. Grow together.*

[Back to
repository](https://github.com/Divakar02/-nearby-local-commerce)
:::
