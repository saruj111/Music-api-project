# Music Explorer

A web application that allows users to search for artists and view details using the Deezer API.

Visit: https://saruj111.github.io/Music-api-project/

## Features
- Search for artists by name.
- View artist details (image, name).
- Proxied API calls to bypass CORS restrictions.

## Prerequisites
- Node.js (v18 or higher recommended)
- npm

## Setup & Installation

```bash
1. Clone the repository
git clone <repository-url>

cd spotify

2. Install dependencies
Install backend dependencies:

cd spotify-music-explorer-backend

npm install

cd ..

Install frontend dependencies:

cd spotify-music-explorer

npm install

cd ..

Running the Application

This application consists of two parts that must be running simultaneously.

1. Start the Backend Proxy Server

Open a terminal and run:

cd spotify-music-explorer-backend

node server.js

The proxy server will start on http://localhost:3000.

2. Start the Frontend Development Server

Open a second terminal and run:

cd spotify-music-explorer

npm run dev

The frontend will start on http://localhost:5173.

3. Access the App

Open your browser and navigate to http://localhost:5173.
