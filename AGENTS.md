# Development Commands

## Available Commands

- `npm start` - Start development server on port 3000
- `npm run build` - Build for production
- `npm test` - Run tests

## Project Structure

```
ecommerce-app/
├── src/
│   ├── components/     # Reusable UI components
│   ├── pages/          # Page components
│   ├── data/           # Sample product data
│   ├── assets/         # Styles and assets
│   └── routes/         # React Router configuration
├── public/             # Static assets
└── build/              # Production build
```

## Color Scheme

- `#FFF8F0` - Cream background
- `#C08552` - Warm orange/brown accent
- `#8C5A3C` - Medium brown
- `#4B2E2B` - Dark brown

## Running the App

1. Install dependencies: `npm install`
2. Start development: `npm start`
3. Build for production: `npm run build`
4. Serve production build: `npx serve -s build -l 5000`