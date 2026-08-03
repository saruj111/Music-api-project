# Music Explorer

A full-stack music exploration application featuring a frontend built with Vite and a backend powered by Express.

## Features

- [ ] Search for artists.
- [ ] View artist details.
- [ ] Responsive design.

## Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- [npm](https://www.npmjs.com/)

## Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd music-api-project
   ```

2. Install dependencies for all parts of the project:
   ```bash
   # Root
   npm install
   
   # Frontend
   cd music-explorer
   npm install
   
   # Backend
   cd ../music-explorer-backend
   npm install
   cd ..
   ```

## Usage

To start both the frontend and backend simultaneously, run the following command from the root directory:

```bash
npm start
```

This will:
- Start the backend server on `http://localhost:3000`.
- Start the frontend development server on `http://localhost:5173`.

## Project Structure

- `/music-explorer`: Frontend application (Vite).
- `/music-explorer-backend`: Backend API (Express).
- `start.js`: Script to orchestrate running both services.

## Known Issues

- The integration with the Spotify API is currently not functional and requires further implementation.

## Built With

- [Node.js](https://nodejs.org/)
- [Express](https://expressjs.com/)
- [Vite](https://vitejs.dev/)
