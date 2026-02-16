# Trading Card Marketplace

A modern, beautiful marketplace for buying, selling, and trading trading cards. Built with Next.js 15, TypeScript, and Tailwind CSS.

## Features

- 🎴 Browse trading card listings
- 💎 Filter by rarity, condition, and price
- 🔄 Support for both sales and trades
- 📱 Fully responsive design
- ✨ Beautiful UI with custom animations
- 🎨 Distinctive design using Outfit & Space Mono fonts

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Components**: shadcn/ui
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js 18.17 or later
- npm or pnpm

### Installation

1. Install dependencies:

```bash
npm install
# or
pnpm install
```

2. Run the development server:

```bash
npm run dev
# or
pnpm dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
trading-card-marketplace/
├── app/                      # Next.js app directory
│   ├── listings/[id]/       # Individual card detail pages
│   ├── layout.tsx           # Root layout
│   ├── page.tsx             # Home page
│   └── globals.css          # Global styles
├── components/              # React components
│   ├── ui/                  # shadcn/ui components
│   ├── navbar.tsx           # Navigation bar
│   ├── trading-card-item.tsx # Card grid item
│   └── filters.tsx          # Filter sidebar
├── lib/                     # Utility functions
│   ├── utils.ts             # General utilities
│   └── mock-data.ts         # Mock card data
└── types/                   # TypeScript types
    └── index.ts             # Type definitions
```

## Features to Add

This is a frontend-only implementation. To make it production-ready, you'll need to add:

- [ ] Backend API (Next.js API routes or separate backend)
- [ ] Database integration (Supabase recommended)
- [ ] User authentication
- [ ] Real image upload functionality
- [ ] Search functionality
- [ ] Filter implementation
- [ ] Messaging system
- [ ] Payment processing
- [ ] Trade negotiation system

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import your repository on [Vercel](https://vercel.com)
3. Deploy with one click

The project is already configured for Vercel deployment with the `next.config.js` file.

## Customization

### Colors

Edit the CSS variables in `app/globals.css` to customize the color scheme:

```css
:root {
  --primary: 262 83% 58%;  /* Main brand color */
  --background: 40 10% 98%; /* Background color */
  /* ... other colors */
}
```

### Fonts

The project uses:
- **Outfit**: Modern, geometric sans-serif for UI
- **Space Mono**: Monospace font for card numbers and details

Change fonts in `app/globals.css` by updating the `@import` URL and font-family properties.

## License

MIT
