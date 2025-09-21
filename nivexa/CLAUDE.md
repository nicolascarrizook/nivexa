# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a React + TypeScript + Vite application with Tailwind CSS for styling. The project uses modern tooling including Vite 7 for fast development builds, React 19 with TypeScript for type safety, and Tailwind CSS v4 with the new Vite plugin integration.

## Development Commands

```bash
# Start development server on port 3000
npm run dev

# Build for production (TypeScript check + Vite build)
npm run build

# Run ESLint for code quality checks
npm run lint

# Preview production build locally
npm run preview
```

## Architecture and Technology Stack

### Core Technologies
- **React 19**: Latest React version with concurrent features
- **TypeScript 5.8**: Strict type checking enabled with comprehensive linting rules
- **Vite 7**: Build tool with HMR, configured with React plugin and Tailwind CSS
- **Tailwind CSS v4**: Using the new @tailwindcss/vite plugin for optimized builds

### TypeScript Configuration
The project uses a composite TypeScript configuration:
- `tsconfig.json`: Root configuration with project references
- `tsconfig.app.json`: Application code configuration with strict mode and bundler module resolution
- `tsconfig.node.json`: Node.js configuration for Vite config and tooling

Key TypeScript settings:
- Target: ES2022
- Module: ESNext with bundler resolution
- Strict mode enabled with additional checks (noUnusedLocals, noUnusedParameters)
- React JSX transform configured

### Build and Development Setup
- **Vite Configuration**: Custom server port 3000, React and Tailwind plugins configured
- **ESLint**: Configured with TypeScript, React Hooks, and React Refresh rules
- **Styling**: Tailwind CSS imported directly in index.css with custom base styles

### Project Structure
- `src/`: Source code directory
  - `main.tsx`: Application entry point with React StrictMode
  - `App.tsx`: Main application component
  - `index.css`: Global styles with Tailwind CSS import
  - `App.css`: Component-specific styles
- `public/`: Static assets served directly

## Key Development Considerations

### When working with components:
- All React components should be in `.tsx` files with proper TypeScript types
- Use React 19 features and hooks appropriately
- Components are rendered in StrictMode for development checks

### When modifying styles:
- Tailwind CSS v4 is available via the @import "tailwindcss" directive
- The application supports both light and dark color schemes via CSS media queries
- Custom styles can be added to index.css or component-specific CSS files

### When updating dependencies:
- Ensure compatibility with React 19 and TypeScript 5.8
- Vite plugins should be compatible with Vite 7
- ESLint configuration uses the new flat config format