# Staybnb — MERN Airbnb-style stays marketplace

Staybnb is a portfolio-ready, full-stack short-stay marketplace demo built with **MongoDB, Express, React and Node.js**. It is an original learning project and is not affiliated with Airbnb.

## What's included

- Responsive landing page, destination cards, property cards and search.
- Search by destination, guest count, property type and nightly price; sort by recommendation, rating or price.
- User registration and login with password hashing and JWT authentication.
- Save/unsave properties while signed in, with a dedicated saved-stays page.
- Listing detail page with gallery, amenities, host details and a booking price breakdown.
- Booking creation with date validation, guest limits and checks against overlapping confirmed bookings.
- Guest trip history and cancellation of future bookings.
- Host dashboard with listing management overview, booking overview and new listing creation.
- MongoDB seed script with 12 sample stays and two demo accounts.
- Render and Vercel deployment configuration.

## Tech stack

| Layer | Technology |
|---|---|
| Frontend | React 18, Vite, React Router, Axios, Lucide icons, CSS |
| Backend | Node.js, Express, Mongoose |
| Database | MongoDB Atlas |
| Authentication | bcryptjs + JWT |
| Deployment | Vercel (frontend) + Render (API) + MongoDB Atlas (database) |

## Requirements

- Node.js 20 or later (Node.js 22 LTS is recommended).
- npm.
- A free MongoDB Atlas account, or a local MongoDB server.

## Run locally

### 1. Create the database

For the easiest setup, create a free MongoDB Atlas cluster:

1. Create an account at [MongoDB Atlas](https://www.mongodb.com/atlas/database).
2. Create a **Free** cluster (512 MB tier).
3. Create a database user and password. These credentials are separate from your Atlas website login.
4. Under **Network Access**, add your current IP address for local development. For Render hosting, you can temporarily allow `0.0.0.0/0`; use a strong database password and do not expose the connection string.
5. Click **Connect → Drivers** and copy the connection string. Replace the username, password and database name. Use `staybnb` as the database name.

Example format:

```text
mongodb+srv://DB_USER:DB_PASSWORD@cluster-name.xxxxx.mongodb.net/staybnb?retryWrites=true&w=majority
```

If your database password contains special characters such as `@`, `#`, `/` or `:`, URL-encode those characters before putting the password in the connection string.

### 2. Configure environment files

Copy the examples:

```bash
# Windows PowerShell
Copy-Item server/.env.example server/.env
Copy-Item client/.env.example client/.env

# macOS / Linux
cp server/.env.example server/.env
cp client/.env.example client/.env
```

Edit `server/.env`:

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb+srv://DB_USER:DB_PASSWORD@YOUR_CLUSTER.mongodb.net/staybnb?retryWrites=true&w=majority
JWT_SECRET=use-a-long-random-secret-at-least-32-characters
FRONTEND_URL=http://localhost:5173
```

Edit `client/.env`:

```env
VITE_API_URL=http://localhost:5000/api
```

Never commit `.env` files. They are ignored by Git.

### 3. Install dependencies

Run from the project root:

```bash
npm run install:all
```

### 4. Add sample data

Run this once after configuring the database:

```bash
npm run seed --prefix server
```

The seed script creates demo users and 12 sample stays. **It deletes and recreates the listings collection each time it runs**, so do not run it again after creating real demo listings unless you want to reset those listings.

Demo accounts:

| Role | Email | Password |
|---|---|---|
| Guest | `demo@staybnb.com` | `Demo1234` |
| Host | `host@staybnb.demo` | `Demo1234` |

### 5. Start the app

From the root directory:

```bash
npm run dev
```

- Frontend: [http://localhost:5173](http://localhost:5173)
- API health: [http://localhost:5000/api/health](http://localhost:5000/api/health)

If the frontend opens but sample stays do not appear, check that the API health endpoint says `database: connected`, then check your MongoDB URI and Atlas IP access list.

## Deploy free for a portfolio demo

The suggested deployment is:

- **MongoDB Atlas Free** — database (512 MB).
- **Render Free Web Service** — Node/Express API. It spins down after 15 minutes without traffic, and its first request after sleeping can take around a minute to wake up. This is normal for the free service.
- **Vercel Hobby** — static React frontend. The Hobby plan is for personal/non-commercial use; review its terms before using it for a commercial project.

Free plans and quotas can change. This setup is intended for a portfolio/demo, not a production booking business.

### A. Set up MongoDB Atlas

Complete Local setup → Step 1. Keep your database connection string handy. Use the same database for local and cloud, or create a separate database name for the deployed demo.

### B. Deploy the API to Render

1. Push the `staybnb-mern` project to a GitHub repository. Do not upload `.env` files.
2. Sign in to [Render](https://render.com) and choose **New → Web Service**.
3. Connect your GitHub repository.
4. Set **Root Directory** to `server`.
5. Set **Build Command** to `npm install`.
6. Set **Start Command** to `npm start`.
7. Choose the **Free** instance type.
8. Add these environment variables in Render:

   | Key | Value |
   |---|---|
   | `NODE_ENV` | `production` |
   | `MONGODB_URI` | Your Atlas connection string |
   | `JWT_SECRET` | A long, random secret (not the example value) |
   | `FRONTEND_URL` | `http://localhost:5173` for the first deploy; update it after deploying Vercel |

9. Create the Web Service and wait for the first deployment to finish.
10. Open `https://YOUR-API.onrender.com/api/health`. It should return JSON with `status: "ok"` and `database: "connected"`.

#### Seed the cloud database

Run the seed script from your computer, pointing it at the Atlas database you intend to use in Render:

1. Put that same Atlas URI in `server/.env` as `MONGODB_URI`.
2. From the project root, run `npm run seed --prefix server`.
3. Refresh the API health endpoint and then continue.

This is a one-time setup. The seed script clears and recreates all listings.

### C. Deploy the React frontend to Vercel

1. Sign in to [Vercel](https://vercel.com) and choose **Add New → Project**.
2. Import the same GitHub repository.
3. Set **Root Directory** to `client`.
4. Framework preset: **Vite**.
5. Build command: `npm run build`.
6. Output directory: `dist`.
7. Add this environment variable:

   | Key | Value |
   |---|---|
   | `VITE_API_URL` | `https://YOUR-API.onrender.com/api` |

8. Deploy. Vercel will give you a public URL such as `https://your-project.vercel.app`.

The `client/vercel.json` file configures client-side route fallback, so routes like `/listing/...` continue to work after refresh.

### D. Connect Vercel to Render (CORS)

1. Copy your Vercel production URL.
2. Open your Render API service → **Environment**.
3. Set `FRONTEND_URL` to your Vercel URL, for example `https://your-project.vercel.app`. You can use a comma-separated list if you also want to allow `http://localhost:5173`.
4. Save changes and let Render redeploy.
5. Open the Vercel site and test the demo guest login.

### E. Share the project

Share the Vercel URL. For the demo guest account use:

```text
Email:    demo@staybnb.com
Password: Demo1234
```

The host dashboard is available after signing in with:

```text
Email:    host@staybnb.demo
Password: Demo1234
```

Change or remove these public demo credentials before using the app for anything beyond a portfolio demonstration. Anyone who knows the shared demo credentials can sign in to that account.

## API endpoints

| Method | Endpoint | Auth | Purpose |
|---|---|---:|---|
| GET | `/api/health` | No | API and DB health |
| POST | `/api/auth/register` | No | Register user |
| POST | `/api/auth/login` | No | Login |
| GET | `/api/auth/me` | Yes | Current user |
| GET | `/api/listings` | No | Search listings |
| GET | `/api/listings/:id` | No | Listing details |
| GET | `/api/listings/mine` | Yes | Host's listings |
| POST | `/api/listings` | Yes | Create listing |
| PUT | `/api/listings/:id` | Yes | Update own listing |
| DELETE | `/api/listings/:id` | Yes | Delete own listing (blocked if upcoming booking exists) |
| POST | `/api/bookings` | Yes | Create a booking |
| GET | `/api/bookings/mine` | Yes | Guest trips |
| GET | `/api/bookings/host` | Yes | Bookings on host's listings |
| PATCH | `/api/bookings/:id/cancel` | Yes | Cancel a future guest booking |
| GET | `/api/users/favorites` | Yes | Saved listings |
| POST | `/api/users/favorites/:listingId` | Yes | Toggle a saved listing |

## Important demo limitations

- This is a portfolio learning project, not an actual Airbnb integration.
- Booking confirmation is stored in MongoDB; there is no payment gateway, refund flow, email notification, identity verification or real-time calendar sync.
- Images are remote Unsplash URLs. To use your own images, host them on an image storage service and paste their URLs when creating a listing. Render's free web service filesystem is ephemeral, so do not rely on local uploads there.
- The map section is a location information placeholder; no maps API key is required.
- Search by selected dates is displayed in the search context, but only the booking API enforces conflicting-date checks.
- The demo does not include production-grade moderation, fraud controls, rate limiting on every endpoint, backups or payment compliance.

## Troubleshooting

**`MONGODB_URI is missing`** — ensure `server/.env` exists and contains `MONGODB_URI`.

**MongoDB connection timeout** — check Atlas Network Access, database username/password, and the connection string. URL-encode special characters in the password.

**CORS error on the deployed site** — set Render's `FRONTEND_URL` to the exact Vercel origin (no trailing slash), then redeploy the API.

**Frontend says it cannot reach the server** — verify `VITE_API_URL` in Vercel points to the Render API and ends in `/api`. After changing a Vercel environment variable, redeploy the frontend.

**First API visit is slow** — the Render free service may have been sleeping. Give the first request time to wake it; subsequent requests should be faster while it remains active.

**Images do not load** — external image URLs depend on the image host. Replace any broken image URL with another public image URL.

---

Built for learning and portfolio demonstration with the MERN stack.
