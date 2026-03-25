# Ludo Frontend Dashboard

A modern Next.js dashboard application for managing a Ludo game platform.

## Features

- 🎮 Comprehensive dashboard for Ludo game management
- 📊 Analytics and statistics tracking
- 👥 User management
- 💰 Payment processing
- 🎯 Live game monitoring
- 📱 Responsive design
- 🎨 Modern UI with Tailwind CSS

## Dashboard Screens

Based on the Figma design, this dashboard includes:

- **Dashboard** - Main overview with key metrics
- **User Dashboard** - User management and analytics
- **Games** - Game management interface
- **Live Games** - Real-time game monitoring
- **Settings** - System configuration
- **Statistics** - Detailed analytics and reports
- **Support Tickets** - Customer support management
- **Payment** - Payment processing and history
- **Admin Games** - Administrative game controls
- **Admin Forward** - Administrative forwarding features
- **Pending** - Pending items management

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm, yarn, or pnpm

### Installation

1. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
```

2. Run the development server:
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

3. Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Tech Stack

- **Framework**: Next.js 14+ with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **UI Components**: Headless UI
- **Backend**: Laravel (API integration coming soon)

## Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── dashboard/         # Dashboard pages
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/            # Reusable components
│   ├── ui/               # Base UI components
│   ├── dashboard/        # Dashboard-specific components
│   └── layout/           # Layout components
├── lib/                  # Utility functions
├── types/                # TypeScript type definitions
└── styles/               # Global styles
```

## Development

This project uses:

- **ESLint** for code linting
- **TypeScript** for type safety
- **Tailwind CSS** for styling
- **Headless UI** for accessible components

## API Integration

The dashboard is designed to integrate with a Laravel backend API. API endpoints will be connected in the next phase of development.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

This project is proprietary and confidential.