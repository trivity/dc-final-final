# DG Air Southwest - Vercel Deployment Guide (Next.js)

## Project Structure
```
frontend/
├── src/
│   ├── app/
│   │   ├── layout.js           # Root layout (Navbar, Footer, SEO)
│   │   ├── globals.css         # Global styles + Tailwind
│   │   ├── page.js             # Home page
│   │   ├── services/page.js    # Services page
│   │   ├── about/page.js       # About page
│   │   ├── contact/page.js     # Contact page
│   │   └── api/
│   │       ├── quotes/route.js # POST/GET /api/quotes
│   │       └── contact/route.js# POST/GET /api/contact
│   ├── components/             # All UI components
│   ├── hooks/                  # Custom hooks
│   └── lib/
│       └── mongodb.js          # MongoDB connection
├── public/images/              # All static images, logo, video
├── next.config.js
├── tailwind.config.js
├── package.json
└── vercel.json
```

## Deploy to Vercel

### 1. Push to Git
```bash
git init
git add .
git commit -m "DG Air Southwest - Next.js"
git remote add origin <your-repo-url>
git push -u origin main
```

### 2. Import to Vercel
1. Go to [vercel.com/new](https://vercel.com/new)
2. Import your repository
3. **Root Directory**: Set to `frontend`
4. **Framework Preset**: Next.js (auto-detected)
5. No build/output overrides needed

### 3. Environment Variables
Add in Vercel dashboard → Settings → Environment Variables:

| Variable | Value |
|----------|-------|
| `MONGO_URL` | `mongodb+srv://user:pass@cluster.mongodb.net` (MongoDB Atlas) |
| `DB_NAME` | `dg_air_southwest` |

### 4. Deploy
Click **Deploy**. Done!

## Notes
- API routes are built into Next.js — no separate backend needed
- MongoDB connection is reused across serverless invocations
- Static images are served from Vercel's CDN automatically
- `REACT_APP_BACKEND_URL` is no longer needed (API is same-origin)
