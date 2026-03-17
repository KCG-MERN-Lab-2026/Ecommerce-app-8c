# Artisan Home - E-commerce Web App

A beautiful, warm-toned e-commerce web application built with React, featuring Apple's San Francisco system fonts and modern typography.

## Features

- **Product Catalog**: Browse a curated collection of handcrafted artisan products
- **Shopping Cart**: Add items, adjust quantities, and remove products
- **Checkout Flow**: Complete mock checkout process with order confirmation
- **Responsive Design**: Works beautifully on desktop and mobile devices

## Color Scheme

The application uses a warm, inviting color palette:
- `#FFF8F0` - Cream background
- `#C08552` - Warm orange/brown accent
- `#8C5A3C` - Medium brown
- `#4B2E2B` - Dark brown

## Typography

The application uses Apple's San Francisco system fonts for a clean, modern aesthetic:
- **Headings**: `-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif`
- **Body text**: System fonts with responsive `clamp()` scaling
- **Font weights**: 600 for headings, 500 for buttons, 400 for body text
- **Line heights**: 1.6-1.7 for optimal readability

## Project Structure

```
src/
├── components/
│   ├── Header/          # Navigation header with cart icon
│   ├── ProductCard/     # Product display card with hover effects
│   └── ProductGrid/     # Grid layout for products
├── pages/
│   ├── Home/            # Landing page with featured products
│   ├── Shop/            # All products listing
│   ├── Cart/            # Shopping cart page
│   ├── Checkout/        # Checkout form with mock payment
│   └── About/           # About page
├── data/
│   └── products.js      # Sample product data
└── assets/
    └── styles/
        └── variables/
            └── colors.js  # Color definitions
```

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm start
   ```

3. Open your browser to `http://localhost:3000`

## Build for Production

```bash
npm run build
```

The built app will be in the `build/` directory.

## Tech Stack

- **React**: Frontend library
- **React Router**: Client-side routing
- **Styled Components**: Component styling
- **React Scripts**: Build tooling

## Design Features

- **Tactile Interactions**: Hover effects with subtle lifts and color transitions
- **Warm Color Palette**: Cream backgrounds with brown/orange accents
- **Responsive Grid**: Auto-fitting grid layout for products
- **Sticky Navigation**: Header stays visible while scrolling
- **Micro-animations**: Smooth transitions for a polished feel