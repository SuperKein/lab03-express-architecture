# Lab 03 - Express Architecture

## Student

- **Full Name:** Hein Wai Yan
- **Student ID:** 681103008

## Project Overview

This Express.js and TypeScript server demonstrates middleware pipelines, modular routers, centralized error handling, static files, and in-memory item CRUD operations.

## Installation

```bash
npm install
npm run build
npm start
```

For development with automatic restarts:

```bash
npm run dev
```

The server runs at `http://localhost:3000` by default.

## API Endpoints

| Method | Endpoint | Headers / Body | Description |
|---|---|---|---|
| GET | `/` | None | Static landing page |
| GET | `/api/v1/system/health` | None | Server health and uptime |
| GET | `/api/v1/system/error-test` | None | Demonstrates centralized error handling |
| GET | `/api/v1/items` | None | Get all items |
| GET | `/api/v1/items/:id` | None | Get one item |
| POST | `/api/v1/items` | `x-student-id`, JSON `{ "name": "Mechanical Keyboard", "price": 2590 }` | Create an item |
| DELETE | `/api/v1/items/:id` | `x-student-id` | Delete an item |

## Verification

All 7 laboratory test cases were verified successfully.

### Landing Page Screenshot

![Landing page](screenshots/landing-page.png)
