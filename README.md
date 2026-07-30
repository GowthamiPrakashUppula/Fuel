# Fuel

Fuel is a React-based frontend application for an athlete nutrition platform. It helps users sign up, complete onboarding, create an athlete profile, and view personalized nutrition plan information.

## Overview

This application provides a guided experience for users to:
- create an account or log in
- complete an onboarding questionnaire
- save athlete profile details
- view and generate a nutrition dashboard plan

The app is built with React and Vite, and it communicates with a backend API for authentication and nutrition-related features.

## Main Features

- User authentication with login and register flows
- Onboarding questionnaire with multi-step experience
- Athlete profile management
- Nutrition dashboard with plan generation support
- Protected routes for authenticated users

## Tech Stack

- React 18
- Vite 5
- React Router DOM
- Axios
- CSS for styling

## Project Structure

- [src/App.jsx](src/App.jsx) – root app component
- [src/routes/AppRoutes.jsx](src/routes/AppRoutes.jsx) – route definitions
- [src/context/AuthContext.jsx](src/context/AuthContext.jsx) – authentication context and session handling
- [src/pages](src/pages) – application pages such as Login, Register, Landing, Onboarding, Profile, and Dashboard
- [src/api](src/api) – API client and onboarding questions configuration
- [src/components](src/components) – reusable UI components

## Getting Started

### Prerequisites

Make sure you have the following installed:
- Node.js (version 18 or later recommended)
- npm

### Install dependencies

```bash
npm install
```

### Run the development server

```bash
npm run dev
```

The app will open locally in your browser using the Vite development server.

### Build for production

```bash
npm run build
```

## Environment Configuration

The frontend uses an API base URL defined in [src/api/client.js](src/api/client.js).

By default, it uses:
- `http://16.16.77.123/api`

If your backend runs locally, you can override it using an environment variable:

```bash
VITE_API_BASE_URL=http://localhost:8080/api
```

## Application Routes

The app includes these main routes:
- `/login` – login page
- `/register` – registration page
- `/landing` – landing page
- `/onboarding` – onboarding flow
- `/profile` – athlete profile page
- `/dashboard` – nutrition dashboard

## Authentication Flow

Authentication is handled through [src/context/AuthContext.jsx](src/context/AuthContext.jsx).

The app stores the authentication token and user info in local storage and uses them to protect private routes.

## API Integration Notes

The frontend expects backend endpoints for:
- authentication login/register
- athlete profile CRUD
- nutrition plan generation and retrieval

The current API client is configured in [src/api/client.js](src/api/client.js).

## Onboarding Configuration

The onboarding questionnaire is defined in [src/api/Questions.js](src/api/Questions.js).

You can modify or extend the onboarding steps there, and the UI will adapt automatically.

## Notes for Contributors

- Keep the app structure modular by placing reusable UI into the components folder.
- If you add new pages, register them in [src/routes/AppRoutes.jsx](src/routes/AppRoutes.jsx).
- If you change API behavior, update the requests in the relevant page components and the client configuration in [src/api/client.js](src/api/client.js).

## License

This project does not currently include a license file. Please confirm the intended open-source or proprietary license before publishing or sharing it publicly.
