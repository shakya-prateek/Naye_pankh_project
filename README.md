# NayePankh Volunteer Management System

A full stack volunteer registration and management application for NayePankh
Foundation. Visitors can learn about the NGO and submit an application, while
authenticated administrators can search, filter, review, update, and delete
volunteer records.

## Live Deployment Architecture

This repository is a monorepo with two independently deployed applications:

- **Vercel:** React frontend from the `client` directory
- **Render:** Express API from the `server` directory
- **MongoDB Atlas:** Production database

The frontend cannot store volunteer data by itself. Deploy the API and database
first, then connect the Vercel frontend using `VITE_API_URL`.

## Features

- Responsive NGO website with Home, About, Work, Volunteer, and Contact sections
- Validated volunteer registration form with success and error feedback
- Secure JWT admin authentication with bcrypt password hashing
- Protected dashboard with global application statistics
- Search by name, city, or area of interest
- Filters for interest, availability, and application status
- Volunteer detail view, status updates, deletion confirmation, and pagination
- API security with Helmet, CORS, request limits, and login rate limiting
- Deployment configuration for Vercel and Render

## Tech Stack

- **Client:** React 19, Vite, Tailwind CSS, React Router, Axios, Framer Motion
- **Server:** Node.js, Express, Mongoose, JWT, bcrypt
- **Database:** MongoDB or MongoDB Atlas

## Project Structure

```text
.
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── lib/
│   │   └── pages/
│   └── .env.example
├── server/
│   ├── scripts/
│   ├── src/
│   │   ├── config/
│   │   ├── constants/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   └── utils/
│   └── .env.example
├── render.yaml
└── README.md
```

## Prerequisites

- Node.js 18 or newer
- npm
- A local MongoDB instance or a free MongoDB Atlas cluster

## Local Setup

### 1. Configure the backend

```bash
cd server
cp .env.example .env
npm install
npm run dev
```

Update `server/.env` before starting:

```env
PORT=5001
NODE_ENV=development
MONGODB_URI=mongodb://127.0.0.1:27017/nayepankh_volunteers
JWT_SECRET=replace_with_a_long_random_secret
JWT_EXPIRES_IN=1d
CLIENT_URL=http://localhost:5173
ADMIN_EMAIL=admin@nayepankh.org
ADMIN_PASSWORD=Admin@123
```

The server runs at `http://localhost:5001`. Its health endpoint is
`http://localhost:5001/api/health`.

### 2. Configure the frontend

Open a second terminal:

```bash
cd client
cp .env.example .env
npm install
npm run dev
```

The website runs at `http://localhost:5173`.

## Sample Admin Login

- **URL:** `http://localhost:5173/admin/login`
- **Email:** `admin@nayepankh.org`
- **Password:** `Admin@123`

These are development credentials from `server/.env.example`. Replace them
before deploying. On first server startup, the admin account is created in
MongoDB and the password is stored only as a bcrypt hash.

### Create or change an admin

Set the desired `ADMIN_EMAIL` and `ADMIN_PASSWORD` in `server/.env`, then run:

```bash
cd server
npm run admin:set
```

If the email exists, its password is changed. If it does not exist, a new admin
is created. Use a strong password with at least 8 characters.

## API Endpoints

| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| `POST` | `/api/volunteers/register` | Public | Submit an application |
| `POST` | `/api/auth/login` | Public | Log in as an admin |
| `GET` | `/api/volunteers` | Admin | List, search, and filter applications |
| `GET` | `/api/volunteers/:id` | Admin | View one application |
| `PATCH` | `/api/volunteers/:id/status` | Admin | Change application status |
| `DELETE` | `/api/volunteers/:id` | Admin | Delete an application |

Protected endpoints require:

```http
Authorization: Bearer YOUR_JWT_TOKEN
```

The list endpoint accepts `search`, `interest`, `availability`, `status`,
`page`, and `limit` query parameters.

## Deploy the Backend to Render

1. Push this repository to GitHub.
2. In Render, choose **New > Blueprint** and select the repository.
3. Render reads `render.yaml` and creates the web service.
4. Add the required environment variables:

   | Variable | Production value |
   | --- | --- |
   | `MONGODB_URI` | MongoDB Atlas connection string |
   | `CLIENT_URL` | Vercel frontend URL |
   | `ADMIN_EMAIL` | Private production admin email |
   | `ADMIN_PASSWORD` | Strong production admin password |
   | `JWT_SECRET` | Long random secret; Render can generate this |

5. Set `CLIENT_URL` to the deployed frontend URL with no trailing slash. During
   the first deployment, use the expected Vercel URL and update it later if the
   final URL differs.
6. Deploy and copy the API URL, such as
   `https://nayepankh-volunteer-api.onrender.com/api`.

For MongoDB Atlas, allow Render network access in Atlas and use the Atlas
connection string for `MONGODB_URI`.

## Deploy the Frontend to Vercel

1. Import the GitHub repository into Vercel.
2. Set the **Root Directory** to `client`.
3. Use these project settings:

   | Setting | Value |
   | --- | --- |
   | Framework preset | Vite |
   | Build command | `npm run build` |
   | Output directory | `dist` |
   | Install command | `npm install` |

4. Add the environment variable:

   ```env
   VITE_API_URL=https://your-render-service.onrender.com/api
   ```

5. Deploy, then update Render's `CLIENT_URL` to the Vercel website URL.
6. Redeploy the Render service after changing `CLIENT_URL`.

The included `client/vercel.json` keeps React Router pages working on refresh.

### Recommended Deployment Order

1. Create the MongoDB Atlas database.
2. Deploy the backend to Render.
3. Deploy the frontend to Vercel with the Render API URL.
4. Update Render's `CLIENT_URL` with the final Vercel domain.
5. Test volunteer registration and admin login in production.

## Production Notes

- Never commit `.env` files. They are already excluded by `.gitignore`.
- Use a long, random `JWT_SECRET` and strong admin password.
- Restrict the MongoDB Atlas network configuration as much as your host allows.
- The API permits comma-separated frontend origins in `CLIENT_URL` when both a
  preview and production URL are needed.

## Useful Commands

From the repository root:

```bash
npm run install:all
npm run dev:server
npm run dev:client
npm run build
```
