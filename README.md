# Wealth Management Dashboard

An Angular-based wealth management dashboard for financial advisors with intelligent tiles, portfolio analysis, and call preparation features.

## Prerequisites

- Node.js (version 16 or higher)
- npm or yarn package manager

## Installation & Setup

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Open your browser and navigate to `http://localhost:4200`

## Available Scripts

- `npm start` - Start development server with auto-reload
- `npm run build` - Build the project for production
- `npm run watch` - Build in watch mode for development
- `npm test` - Run unit tests

## Project Structure

```
src/
├── app/
│   ├── components/
│   │   ├── client-profile/
│   │   ├── smart-tile/
│   │   └── tiles/
│   │       ├── client-summary-tile/
│   │       ├── market-risks-tile/
│   │       ├── meeting-topics-tile/
│   │       ├── personal-reminders-tile/
│   │       └── portfolio-analysis-tile/
│   └── app.component.ts
├── assets/
├── styles.css
├── main.ts
└── index.html
```

## Features

- **Smart Tiles**: AI-powered dashboard tiles with summarization
- **Portfolio Analysis**: Charts and metrics for client portfolios
- **Risk Assessment**: Market risk analysis with visual indicators
- **Call Preparation**: Automated meeting agenda generation
- **Responsive Design**: Works on desktop and mobile devices

## Technologies Used

- Angular 17+ (Standalone Components)
- Chart.js for data visualization
- Tailwind CSS for styling
- TypeScript for type safety

## Development

This project uses Angular CLI for development and build processes. All components are standalone components following Angular's modern practices.

To add new components:
```bash
ng generate component components/new-component --standalone
```

## Build for Production

```bash
npm run build
```

The build artifacts will be stored in the `dist/` directory.