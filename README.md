# AJ Sports – Angular Project

**One Man Army | Built for Champions**

This is the full Angular 19 conversion of the AJ Sports single-page website.

## Project Structure

```
aj-sports/
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   ├── navbar/           – Fixed top navbar with scroll effect
│   │   │   ├── hero/             – Hero section with animated cricket bat SVG
│   │   │   ├── featured-carousel/– Sliding product carousel
│   │   │   ├── brand-story/      – Brand story + pillars section
│   │   │   ├── testimonials/     – Customer testimonials grid
│   │   │   ├── product-card/     – Reusable product card component
│   │   │   ├── shop/             – Shop page (filter, sort, quick view)
│   │   │   ├── contact/          – Contact page with form + map
│   │   │   └── footer/           – Shared footer component
│   │   ├── models/
│   │   │   └── product.model.ts  – Product, CartItem, Testimonial interfaces
│   │   ├── services/
│   │   │   ├── product.service.ts    – Product data & helpers
│   │   │   ├── cart.service.ts       – Cart state (Angular signals)
│   │   │   ├── toast.service.ts      – Toast notification service
│   │   │   └── navigation.service.ts – In-app page navigation
│   │   ├── app.component.ts      – Root component
│   │   └── app.component.html    – Root template (cart drawer, toast, page routing)
│   ├── styles.css                – Global CSS (all original styles)
│   ├── main.ts                   – App bootstrap
│   └── index.html
├── angular.json
├── package.json
└── tsconfig.json
```

## Setup & Run

```bash
# Install dependencies (requires Node.js 18+)
npm install

# Start dev server
npm start
# → http://localhost:4200
```

## Key Angular Features Used

| Feature | Where Used |
|---|---|
| **Standalone Components** | All components — no NgModule |
| **Signals** | Cart state, navigation, toast, UI toggles |
| **Computed Signals** | Cart total qty/price, filtered+sorted products |
| **@for / @if** | New Angular 17+ control flow syntax |
| **inject()** | Service injection in all components |
| **HostListener** | Scroll events in navbar + app root |
| **FormsModule / ngModel** | Contact form + shop sort dropdown |
| **Output / EventEmitter** | Product card → parent communication |

## Pages

- **Home** – Hero, Featured Carousel, Brand Story, Testimonials, Footer
- **Shop** – Filter by category, sort, product grid, quick view modal
- **Contact** – Info cards, WhatsApp CTA, contact form, map

## Features

- 🛒 Cart drawer with live totals (Angular signals)
- 🔍 Product quick view modal
- 🎛️ Filter by category + sort by price/rating/newest
- 📱 Responsive mobile navigation
- 🌟 Scroll progress bar
- 🔔 Toast notifications
- 💬 WhatsApp checkout integration
- ✨ Fade-in scroll animations (IntersectionObserver)
