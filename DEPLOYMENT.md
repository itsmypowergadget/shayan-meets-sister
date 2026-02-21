# Baby Shower Website - Deployment Guide

## Frontend Deployment (Netlify)

### Prerequisites
- Netlify account (free tier)
- GitHub repository with your code

### Steps

1. **Push code to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Baby shower website"
   git remote add origin <your-github-repo>
   git push -u origin main
   ```

2. **Connect to Netlify**
   - Go to [Netlify](https://app.netlify.com)
   - Click "Add new site" → "Import an existing project"
   - Connect your GitHub repository

3. **Configure Build Settings**
   - Base directory: `frontend`
   - Build command: `yarn build`
   - Publish directory: `frontend/build`

4. **Set Environment Variables** (in Netlify dashboard)
   - `REACT_APP_BACKEND_URL` = Your backend URL (see below)

---

## Backend Deployment Options

### Option 1: Render.com (Recommended - Free)

1. Go to [Render](https://render.com)
2. Create new "Web Service"
3. Connect GitHub repository
4. Configure:
   - Root Directory: `backend`
   - Build Command: `pip install -r requirements.txt`
   - Start Command: `uvicorn server:app --host 0.0.0.0 --port $PORT`

5. Add Environment Variables:
   ```
   DATABASE_URL=postgresql://postgres.ufcfoqmnptzvuowvkpun:[YOUR-PASSWORD]@aws-1-ap-southeast-1.pooler.supabase.com:6543/postgres
   USE_SUPABASE=true
   CORS_ORIGINS=https://your-netlify-site.netlify.app
   ```

### Option 2: Railway.app (Free tier available)

1. Go to [Railway](https://railway.app)
2. Deploy from GitHub
3. Same environment variables as above

---

## Database (Supabase - Already Configured)

Your Supabase database is ready. Tables will be created automatically on first backend startup.

Tables:
- `rsvps` - Guest RSVPs
- `wishes` - Baby wishes
- `blessings` - Global blessings
- `future_messages` - Time capsule messages

---

## Environment Variables Summary

### Frontend (.env or Netlify)
```
REACT_APP_BACKEND_URL=https://your-backend.onrender.com
```

### Backend (Render/Railway)
```
DATABASE_URL=postgresql://postgres.ufcfoqmnptzvuowvkpun:[YOUR-PASSWORD]@aws-1-ap-southeast-1.pooler.supabase.com:6543/postgres
USE_SUPABASE=true
CORS_ORIGINS=https://your-site.netlify.app
```

---

## Switching Between MongoDB and Supabase

In backend `.env`:
- `USE_SUPABASE=true` → Uses Supabase (PostgreSQL)
- `USE_SUPABASE=false` → Uses MongoDB (local/Atlas)

---

## Quick Test Commands

```bash
# Test backend locally
cd backend
uvicorn server:app --reload --port 8001

# Test API
curl http://localhost:8001/api/
curl http://localhost:8001/api/stats
```
