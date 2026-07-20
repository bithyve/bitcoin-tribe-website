# Bitcoin Tribe Website

This project is a Next.js application that replicates the functionality and design of the bitcointribe.app website.

## Project Structure

The project is organized as follows:

```
bitcoin-tribe-website
├── app
│   ├── blog
│   │   └── page.tsx        # Blog page component
│   ├── contact
│   │   └── page.tsx        # Contact page component
│   ├── features
│   │   └── page.tsx        # Features page component
│   ├── registry
│   │   └── page.tsx        # Registry page component
│   ├── globals.css          # Global CSS styles
│   ├── layout.tsx           # Layout component
│   └── page.tsx             # Main entry point component
├── components
│   ├── header.tsx           # Header component
│   ├── hero.tsx             # Hero section component
│   ├── navigation.tsx       # Navigation menu component
│   └── sections
│       └── index.ts         # Section components
├── lib
│   └── utils.ts             # Utility functions
├── public
│   └── assets               # Static assets
├── package.json             # npm configuration
├── tsconfig.json            # TypeScript configuration
└── next.config.ts           # Next.js configuration
```

## Setup Instructions

1. **Clone the repository:**
   ```
   git clone <repository-url>
   cd bitcoin-tribe-website
   ```

2. **Install dependencies:**
   ```
   npm install
   ```

3. **Run the development server:**
   ```
   npm run dev
   ```

4. **Open your browser and navigate to:**
   ```
   http://localhost:3000
   ```

## Features

- Responsive design
- Blog functionality
- Contact form
- Feature showcase
- Registry page

## Usage Guidelines

- Modify components in the `components` directory to customize the UI.
- Update the pages in the `app` directory to change the content and structure of the website.
- Use the `lib/utils.ts` file for any utility functions needed across the application.

## Contributing

Contributions are welcome! Please open an issue or submit a pull request for any improvements or bug fixes.