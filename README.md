# Carbonetics

> AI-Powered Sustainability Intelligence Platform

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, React Router v6, Tailwind CSS |
| Backend | Node.js, Express |
| Database | MongoDB Atlas |
| Hosting | Any Node-compatible host (Railway, Render, Heroku, VPS) |

---

## Project Structure

```
carbonetics/
├── frontend/              # React app
│   ├── src/
│   │   ├── components/    # Navbar, Footer, useFadeIn
│   │   └── pages/         # Home, Services, About, Team, Contact
│   ├── public/
│   └── package.json
├── backend/               # Express API
│   ├── controllers/       # contactController.js
│   ├── models/            # Contact.js (MongoDB schema)
│   ├── routes/            # contact.js
│   ├── server.js
│   └── package.json
├── .gitignore
└── README.md
```

---

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/yourusername/carbonetics.git
cd carbonetics
```

### 2. Install dependencies

```bash
npm run install:all
```

Or manually:

```bash
cd backend && npm install
cd ../frontend && npm install
```

### 3. Configure environment variables

```bash
cp backend/.env.example backend/.env
```

Edit `backend/.env`:

```env
PORT=5000
MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/carbonetics?retryWrites=true&w=majority
NODE_ENV=development
```

### 4. Run in development

Open two terminals:

**Terminal 1 — Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 — Frontend:**
```bash
cd frontend
npm start
```

Frontend: http://localhost:3000  
Backend API: http://localhost:5000

---

## MongoDB Atlas Setup

1. Go to [mongodb.com/cloud/atlas](https://mongodb.com/cloud/atlas)
2. Create a free cluster
3. Create a database user with password
4. Whitelist your IP (or `0.0.0.0/0` for all)
5. Click **Connect > Connect your application**
6. Copy the connection string into `backend/.env` as `MONGODB_URI`

The database and `contacts` collection are created automatically on first form submission.

---

## MongoDB Schema

### Contact

| Field | Type | Required | Notes |
|-------|------|----------|-------|
| name | String | ✅ | max 100 chars |
| email | String | ✅ | max 200 chars, validated |
| phone | String | ❌ | max 30 chars |
| website | String | ❌ | max 300 chars, URL validated |
| message | String | ✅ | max 5000 chars |
| ipAddress | String | ❌ | auto-captured |
| status | String | ❌ | `new` / `read` / `replied` |
| createdAt | Date | auto | Mongoose timestamp |
| updatedAt | Date | auto | Mongoose timestamp |

---

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/contact` | Submit contact form |
| GET | `/api/contact` | List all submissions (admin) |
| GET | `/api/health` | Health check |

---

## Production Build

```bash
# Build React frontend
npm run build

# Start server (serves frontend + API)
NODE_ENV=production npm start
```

Update `backend/server.js` CORS origin with your actual domain.

---

## Deploying to Render (Free)

1. Push to GitHub
2. Go to [render.com](https://render.com)
3. New → Web Service → connect your repo
4. Set **Build Command**: `npm run install:all && npm run build`
5. Set **Start Command**: `npm start`
6. Add environment variables from `.env`
7. Deploy ✅

---

## Pages

| Route | Page |
|-------|------|
| `/` | Home |
| `/services` | Services |
| `/about` | About |
| `/team` | Team |
| `/contact` | Contact |

---

## License

©2025 Carbonetics.ca. All Rights Reserved.
