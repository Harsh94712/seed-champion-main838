# Agronova - Gamified Learning for Sustainable Farming

A React-based web application that gamifies sustainable farming education through interactive challenges, community features, and progress tracking.

## Technologies Used

- **Vite** - Fast build tool and development server
- **TypeScript** - Type-safe JavaScript
- **React** - UI library
- **shadcn-ui** - Modern UI components
- **Tailwind CSS** - Utility-first CSS framework

## Getting Started

### Prerequisites

- Node.js (recommended: install with [nvm](https://github.com/nvm-sh/nvm#installing-and-updating))
- npm or yarn

### Installation

```sh
# Clone the repository
git clone <YOUR_GIT_URL>

# Navigate to the project directory
cd <YOUR_PROJECT_NAME>

# Install dependencies
npm install

# Start the development server
npm run dev
```

## Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm run build:dev` - Build in development mode
- `npm run lint` - Run ESLint
- `npm run preview` - Preview production build locally

## Project Structure

```
src/
├── components/          # React components
│   ├── ui/             # shadcn-ui components
│   └── ...             # Application components
├── hooks/              # Custom React hooks
├── lib/                # Utility functions
├── pages/              # Page components
└── ...
```

## Features

- Interactive farming challenges
- Community engagement
- Progress tracking and leaderboards
- Market price information
- Planting calendar
- Facility mapping

## Development

Agronova uses modern React patterns with TypeScript for type safety. UI components are built with shadcn-ui and styled with Tailwind CSS.

## Deployment

Build the project for production:

```sh
npm run build
```

The built files will be in the `dist` directory, ready for deployment to any static hosting service.