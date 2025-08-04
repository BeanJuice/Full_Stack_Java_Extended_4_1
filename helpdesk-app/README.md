# Help Desk App

This example shows a minimal full-stack application with a Node/Express backend using SQLite and a React frontend.

## Running the server

```bash
cd server
npm install
npm start
```

The server listens on `http://localhost:3001` and exposes two endpoints:

- `POST /api/tickets` to create tickets
- `GET /api/tickets` to list tickets

A local SQLite database `tickets.db` is created automatically.

## Running the client

Open `client/index.html` in your browser. It uses React from a CDN and loads the React code from `app.jsx`.

The page provides a form to create new help desk tickets and a simple admin dashboard showing all tickets. Styles are defined in `style.css`.
