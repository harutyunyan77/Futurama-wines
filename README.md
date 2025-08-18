# Futurama Wines

This is a Vue 3 web application built with TypeScript, Pinia, and Tailwind CSS to assign favorite red wines to Futurama characters. It fetches data from `https://api.sampleapis.com/futurama/characters` and `https://api.sampleapis.com/wines/reds` using Axios, maps them together, and presents the results in a mobile-responsive interface with search and sort functionality.

## Features

- **Data Fetching**: Uses Axios to retrieve Futurama characters and red wines.
- **Data Mapping**: Assigns each character a favorite red wine based on an alphabetical mapping strategy.
- **UI**: Displays character cards with assigned wines, featuring a search bar and sort options.
- **Error Handling**: Manages API errors and loading states gracefully.
- **Mobile-Friendly**: Responsive design powered by Tailwind CSS.
- **State Management**: Utilizes Pinia for centralized state management.

## Prerequisites

To run this project locally, ensure you have the following installed:

- **Node.js** (v16 or higher)
- **npm** (v7 or higher)

## Installation

1. **Clone the Repository**:

   ```bash
   git clone <repository-url>
   cd futurama-wines
   ```

2. **Install Dependencies**:

   ```bash
   npm install
   ```

3. **Run the Development Server**:

   ```bash
   npm run dev
   ```

4. **Open the App**:
   Open your browser and navigate to `http://localhost:5173` (or the port specified by Vite).

## Project Structure

```
futurama-wines/
├── public/                 # Static assets (e.g., index.html)
├── src/
│   ├── api/                # API-related files (e.g., api.js, ts_api.ts)
│   ├── assets/             # CSS and images (e.g., main.css)
│   ├── components/         # Vue components (e.g., CharacterCard.vue)
│   ├── stores/             # Pinia stores (e.g., CharactersStore.js, CharactersStore.ts)
│   ├── App.vue             # Root Vue component
│   ├── main.ts             # App entry point with TypeScript
├── .gitignore              # Git ignore file
├── index.html              # Main HTML file
├── package.json            # Project dependencies and scripts
├── postcss.config.js       # PostCSS configuration
├── README.md               # This file
├── tailwind.config.js      # Tailwind CSS configuration
├── tsconfig.json           # TypeScript configuration
├── tsconfig.app.json       # TypeScript app-specific configuration
├── tsconfig.buildinfo      # TypeScript build info
├── tsconfig.node.json      # TypeScript node-specific configuration
├── vite.config.ts          # Vite configuration with TypeScript
```

## Dependencies

- **Vue 3**: Core framework for building the app.
- **Pinia**: State management library.
- **Axios**: HTTP client for API requests.
- **Tailwind CSS**: Utility-first CSS framework for styling.
- **Vite**: Build tool for fast development and production builds.
- **TypeScript**: Adds static typing to JavaScript.

## Usage

- The app loads character and wine data on startup and displays them as cards.
- Use the **search bar** to filter characters by name.

## Development Notes

- **Commit Messages**: Includes descriptive commits reflecting the development process.
- **TypeScript**: Ensures type safety across the codebase.
- **Build Process**: Uses `vue-tsc -b` for TypeScript compilation followed by Vite build.

## Future Improvements

- Enhance mapping logic with attribute-based wine pairing.
- Add animations or Futurama-themed Easter eggs.
- Implement additional filters or user preferences.

## Contact

For questions, reach out via email or during the screen-share session.
