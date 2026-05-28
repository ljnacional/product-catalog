# Product Catalog Application

A modern, responsive web application for managing and showcasing products with advanced features and a beautiful user interface.

## 🔍 Overview
This project is a product management system built with React and Vite, featuring dual view modes (table and grid), real-time search, dynamic filtering, favorites system, and detailed product modals. The application consumes data from the DummyJSON API to showcase smartphone products.

## 🛠️ Tech Stack

### Frontend
- **React 18.3** - JavaScript library for building user interfaces
- **Vite 5.4.10** - Next-generation frontend tooling for fast development
- **Material-UI (MUI) 6.1.7** - React component library for UI components
- **React Router DOM 6.28.0** - Declarative routing for React applications
- **Axios** - Promise-based HTTP client for API requests
- **Framer Motion** - Animation library for React
- **Lucide React** - Beautiful & consistent icon toolkit
- **React Toastify** - Notification system for React

### Styling
- **Tailwind CSS** - Utility-first CSS framework
- **@emotion/react & @emotion/styled** - CSS-in-JS library for styling

### Development Tools
- **ESLint** - Pluggable linting utility for JavaScript and React
- **@vitejs/plugin-react** - Vite plugin for React with Fast Refresh


## 📦 Installation

Follow these steps to set up the project locally:

### Prerequisites
- Node.js (version 18 or higher recommended)
- npm or yarn package manager
- Git (for cloning the repository)

## ▶️ Usage

### Development Server
To start the application in development mode:
```bash
npm run dev
```
The application will be available at [http://localhost:5173](http://localhost:5173)

### Production Build
To create an optimized production build:
```bash
npm run build
```
This will generate optimized assets in the `dist` directory.

### Preview Production Build
To preview the production build locally:
```bash
npm run preview
```
This serves the built application from the `dist` directory at [http://localhost:4173](http://localhost:4173)

### Linting
To check for code style issues:
```bash
npm run lint
```
This runs ESLint on all JavaScript and JSX files.

## 🔌 API Documentation

### Data Source
The application fetches product data from the [DummyJSON API](https://dummyjson.com/docs/products), specifically the smartphones endpoint.

### Data Structure
Each product object contains:
- `id`: Unique identifier
- `title`: Product name
- `description`: Detailed description
- `category`: Product category (always "smartphones" in this app)
- `price`: Numerical price value
- `discountPercentage`: Discount percentage applied
- `rating`: Average rating (0-5 scale)
- `stock`: Available inventory count
- `brand`: Manufacturer name
- `thumbnail`: URL to product thumbnail image
- `images`: Array of image URLs (up to 4 images)

## 📦 Package Details

### Dependencies (Runtime)

| Package | Version | Purpose |
|---------|---------|---------|
| `@emotion/react` | ^11.13.3 | CSS-in-JS library for styling MUI components |
| `@emotion/styled` | ^11.13.0 | Styled components API for emotion |
| `@fontsource/roboto` | ^5.1.0 | Roboto font package for consistent typography |
| `@mui/icons-material` | ^6.1.7 | Material Design icons |
| `@mui/material` | ^6.1.7 | Core Material-UI component library |
| `axios` | ^1.7.7 | HTTP client for API requests |
| `framer-motion` | ^11.11.17 | Animation library for React |
| `lucide-react` | ^0.460.0 | Icon collection for UI elements |
| `react` | ^18.3.1 | React library |
| `react-dom` | ^18.3.1 | React DOM for rendering |
| `react-router-dom` | ^6.28.0 | Routing library for React |
| `react-toastify` | ^10.0.6 | Notification system |

### DevDependencies

| Package |  Purpose |
|---------|---------|---------|
| `@eslint/js` | ESLint core functionality |
| `@types/react` |  TypeScript definitions for React |
| `@types/react-dom` |  TypeScript definitions for React DOM |
| `@vitejs/plugin-react` |  Vite plugin for React with Fast Refresh |
| `eslint` | Pluggable linting utility |
| `eslint-plugin-react` |  ESLint plugin for React |
| `eslint-plugin-react-hooks` |  ESLint plugin for React Hooks |
| `eslint-plugin-react-refresh` |  ESLint plugin for Fast Refresh |
| `tailwindcss` |  Utility-first CSS framework |
| `vite` |  Build tool and development server |