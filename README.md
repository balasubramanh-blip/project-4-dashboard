# Express Integration & Cloud Deployment (Project 4)

## Project Overview & Features
A full-stack task dashboard powered by an Express.js REST API and deployed to the cloud.
- **RESTful API:** Implements `GET /api/items`, `POST /api/items`, and `GET /api/config` serving JSON responses.
- **Middleware:** Uses `express.json()` for JSON body parsing and custom timestamped request logging.
- **Environment Variable Setup:** Reads `PORT`, `APP_TITLE`, and `NODE_ENV` via `process.env`.
- **Production-Oriented UX:** Includes loading indicators, user-friendly error handling, card hover animations, and a responsive CSS Grid layout.

## Local Setup
1. Install dependencies: `npm install`
2. Copy `.env.example` to `.env`: `cp .env.example .env`
3. Start the server: `npm start`
4. Open `http://localhost:3000` in your browser.

## Environment Variable Setup
- `PORT`: Port number the Express server listens on (defaults to `3000`).
- `APP_TITLE`: Custom title displayed in the dashboard header and browser tab.
- `NODE_ENV`: Environment indicator (`development` or `production`).

## Cloud Deployment Steps (Render)
1. Push all source files to a GitHub repository.
2. Log in to Render and select **New + > Web Service**.
3. Connect the GitHub repository.
4. Set **Build Command** to `npm install` and **Start Command** to `npm start`.
5. Navigate to the **Environment** tab in Render and add `APP_TITLE` and `NODE_ENV`.
6. Save changes to trigger a redeploy and verify the live URL reflects the updated environment variables.

## Live URL & Screenshots
- **Live Application URL:** [INSERT YOUR DEPLOYED URL HERE]
- **Screenshots:**
  - `screenshots/live_app.png`
  - `screenshots/deployment_logs.png`
