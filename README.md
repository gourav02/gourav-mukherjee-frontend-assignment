# Frontend Developer - Home Assignment

A modern e-commerce product catalog built with React, TypeScript, and Tailwind CSS.

## Tech Stack

- **React** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **React Router** - Navigation
- **Vite** - Build tool

## Project Structure

```
src/
├── api/              # API request logic and data-fetching functions
├── components/       # Reusable UI components
├── icons/           # Icon assets (place your .svg files here)
├── pages/           # Page-level components (routes)
├── types/           # TypeScript type definitions
├── main.tsx         # Application entry point
└── tailwind.css     # Tailwind CSS configuration
```

## Features

### Products Page
- Display products in a responsive grid layout
- **Search** - Real-time product search
- **Filter** - Filter by category
- **Sort** - Sort by:
  - Price: Low to High
  - Price: High to Low
  - Newest
  - Oldest
- **Pagination** - Navigate through product pages
- Click any product to view details

### Product Details Page
- Product image gallery with thumbnails
- Complete product information:
  - Title, description, price
  - Rating and reviews
  - Brand, SKU, stock status
  - Dimensions and weight
  - Tags
- Expandable sections:
  - Warranty Information
  - Shipping Information
  - Return Policy
- Customer reviews with ratings and dates
- Back to Products navigation

## Installation & Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start development server:**
   ```bash
   npm run dev
   ```

3. **Build for production:**
   ```bash
   npm run build
   ```

4. **Preview production build:**
   ```bash
   npm run preview
   ```

## API Integration

The application uses the DummyJSON API for product data:
- Base URL: `https://dummyjson.com`
- All API calls are handled in `src/api/products.ts`
- No hardcoded data - all product information is fetched from the API

## Icons

Place your downloaded `.svg` icon files in the `src/icons/` directory.

## Development Notes

- The application is fully responsive and works on all screen sizes
- All interactions shown in the Figma design are functional
- Code is well-commented for easy understanding
- TypeScript ensures type safety throughout the application
- Tailwind CSS provides consistent styling

## Browser Support

Modern browsers (Chrome, Firefox, Safari, Edge)

## License

This is an assignment project.

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
