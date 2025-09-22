# 🚀 Deployment Guide

## Prerequisites
- Git installed on your machine
- GitHub account
- Netlify account (free)
- Railway account (free) or alternative backend hosting

## Step 1: Prepare Your Repository

1. Initialize Git repository (if not already done):
```bash
git init
git add .
git commit -m "Initial commit - AI Social Media Platform"
```

2. Create a GitHub repository and push:
```bash
git remote add origin https://github.com/yourusername/ai-social-media-platform.git
git branch -M main
git push -u origin main
```

## Step 2: Deploy Backend to Railway

1. Go to [Railway.app](https://railway.app) and sign in with GitHub
2. Click "New Project" → "Deploy from GitHub repo"
3. Select your repository
4. Railway will detect it's a Node.js app automatically
5. Set the following environment variables in Railway dashboard:
   ```
   NODE_ENV=production
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/socialmind
   JWT_SECRET=your-super-secret-jwt-key
   GEMINI_API_KEY=your-google-gemini-api-key
   CLIENT_URL=https://your-app.netlify.app
   ```
6. Railway will provide you with a URL like `https://your-app.railway.app`

## Step 3: Deploy Frontend to Netlify

1. Go to [Netlify](https://netlify.com) and sign in with GitHub
2. Click "Add new site" → "Import an existing project"
3. Choose GitHub and select your repository
4. Configure build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
5. Set environment variables in Netlify dashboard:
   ```
   VITE_API_URL=https://your-backend.railway.app/api
   ```
6. Click "Deploy site"

## Step 4: Configure Database (MongoDB Atlas)

1. Go to [MongoDB Atlas](https://cloud.mongodb.com)
2. Create a free cluster
3. Create a database user
4. Get the connection string
5. Update MONGODB_URI in Railway with your Atlas connection string

## Step 5: Get Google Gemini API Key

1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Create a new API key
3. Add it to both Railway (GEMINI_API_KEY) and your local .env

## Step 6: Update CORS Settings

Once you have your Netlify URL, update the CLIENT_URL in Railway environment variables.

## Step 7: Test Your Deployment

1. Visit your Netlify URL
2. Test user registration and login
3. Test content generation
4. Test social media automation demo
5. Verify calendar functionality

## 🎯 Your URLs will be:
- **Frontend**: `https://your-app-name.netlify.app`
- **Backend**: `https://your-app-name.railway.app`

## 🛠️ Alternative Backend Hosting Options:
- **Render**: Similar to Railway, also free tier
- **Heroku**: Classic choice (has free tier limitations)
- **Vercel**: For serverless functions (requires code restructuring)