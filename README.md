# Fresh Market - Gatsby Grocery Store

A complete grocery store application built with Gatsby, featuring shopping cart functionality and Stripe payment integration.

## Features

- Product catalog with featured items
- Shopping cart with localStorage persistence
- Stripe Checkout integration (custom UI mode)
- Real-time cart updates
- Responsive design with Tailwind CSS
- Framer Motion animations
- TypeScript support

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file based on `.env.example`:
```bash
cp .env.example .env
```

3. Add your Stripe keys to `.env`:
```
GATSBY_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...
```

### Development

Run the development server:
```bash
npm run develop
```

The site will be available at `http://localhost:8000`

### Build

Build for production:
```bash
npm run build
```

Serve the production build:
```bash
npm run serve
```

## Project Structure

```
gatsby/
├── src/
│   ├── api/                    # Gatsby Functions (API routes)
│   │   ├── create-checkout-session.ts
│   │   └── session-status.ts
│   ├── components/             # React components
│   │   ├── HeroBanner.tsx
│   │   ├── StoreFooter.tsx
│   │   ├── StoreHeader.tsx
│   │   ├── StoreNavigation.tsx
│   │   └── TopBar.tsx
│   ├── context/                # React Context
│   │   └── cart-context.tsx
│   ├── lib/                    # Utilities and constants
│   │   └── constants.ts
│   ├── pages/                  # Gatsby pages
│   │   ├── index.tsx
│   │   ├── product.tsx
│   │   ├── cart.tsx
│   │   └── checkout/
│   │       ├── index.tsx
│   │       ├── stripe.tsx
│   │       └── success.tsx
│   └── styles/
│       └── globals.css
├── gatsby-browser.tsx          # Browser APIs
├── gatsby-config.ts            # Gatsby configuration
├── gatsby-ssr.tsx             # SSR APIs
├── tailwind.config.ts         # Tailwind configuration
└── tsconfig.json              # TypeScript configuration
```

## Technologies

- **Gatsby 5** - Static site generator
- **React 18** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS 3.4** - Styling
- **Stripe** - Payment processing
- **Framer Motion** - Animations
- **Lucide React** - Icons

## License

MIT
