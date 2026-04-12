# DG Air Southwest - Vercel Deployment Guide

## Project Structure (Vercel-Ready)
```
/
├── api/
│   └── index.py           # FastAPI serverless function (all /api/* routes)
├── frontend/
│   ├── src/               # React source code
│   ├── public/            # Static assets (images, video)
│   └── package.json
├── vercel.json            # Vercel configuration
├── requirements.txt       # Python dependencies for API
└── VERCEL_DEPLOY.md       # This file
```

## Deploy to Vercel

### 1. Prerequisites
- A [Vercel account](https://vercel.com)
- A [MongoDB Atlas](https://www.mongodb.com/atlas) cluster (free tier works)
- Git repository (GitHub/GitLab/Bitbucket)

### 2. Push to Git
```bash
git init
git add .
git commit -m "DG Air Southwest website"
git remote add origin <your-repo-url>
git push -u origin main
```

### 3. Import to Vercel
1. Go to [vercel.com/new](https://vercel.com/new)
2. Import your Git repository
3. Vercel will auto-detect the `vercel.json` configuration

### 4. Set Environment Variables
In Vercel Project Settings → Environment Variables, add:

| Variable | Value | Example |
|----------|-------|---------|
| `MONGO_URL` | Your MongoDB Atlas connection string | `mongodb+srv://user:pass@cluster.mongodb.net` |
| `DB_NAME` | Database name | `dg_air_southwest` |
| `REACT_APP_BACKEND_URL` | Leave **empty** (same domain) | `` |

### 5. Deploy
Click **Deploy**. Vercel will:
- Build the React frontend (`yarn build`)
- Deploy the Python API as a serverless function
- Serve static files from the React build output

### 6. Custom Domain (Optional)
In Vercel Project Settings → Domains, add your domain (e.g., `dgairsouthwest.com.au`).

## How It Works
- **Frontend**: React app built as static files, served by Vercel's CDN
- **API**: FastAPI runs as a single serverless function, handling all `/api/*` routes
- **Database**: MongoDB Atlas (cloud) - connection is lazy-initialized per invocation
- **Images/Video**: Served as static assets from `/public/images/`

## Environment Variable Notes
- `REACT_APP_BACKEND_URL` should be **empty** on Vercel (API is same domain)
- `MONGO_URL` must point to a cloud MongoDB (Atlas), not localhost
- Both variables must be set in Vercel dashboard, not in `.env` files
