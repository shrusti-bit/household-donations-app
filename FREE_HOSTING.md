# 🆓 Free Hosting Options for Your Website

Here are the best **completely free** options to host your Next.js application:

## 🥇 Option 1: Vercel (Recommended - Easiest)

**Why Vercel?**
- Made by Next.js creators - perfect compatibility
- Zero configuration needed
- Free SSL certificate
- Automatic deployments from GitHub
- Generous free tier

### Free Tier Includes:
- ✅ Unlimited personal projects
- ✅ 100GB bandwidth/month
- ✅ Automatic HTTPS
- ✅ Global CDN
- ✅ Serverless functions (API routes work perfectly)
- ✅ Preview deployments for every commit

### Deploy in 3 Steps:

1. **Push to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/yourusername/household-donations.git
   git push -u origin main
   ```

2. **Import to Vercel:**
   - Go to https://vercel.com
   - Sign up with GitHub
   - Click "New Project"
   - Import your repository
   - Add environment variables (see below)

3. **Set Environment Variables in Vercel:**
   ```
   MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/household-donations
   JWT_SECRET=your-secret-key-here
   ADMIN_EMAIL=admin@example.com
   ADMIN_PASSWORD=admin123
   NEXT_PUBLIC_APP_NAME=Be a Santa This Christmas
   NEXT_PUBLIC_PROJECT_NAME=Senior Citizen Home Project
   ```

**That's it!** Your site will be live at: `https://your-project.vercel.app`

---

## 🥈 Option 2: Netlify

**Free Tier Includes:**
- ✅ 100GB bandwidth/month
- ✅ 300 build minutes/month
- ✅ Automatic HTTPS
- ✅ Serverless functions

### Deploy to Netlify:

1. **Push to GitHub** (same as above)

2. **Connect to Netlify:**
   - Go to https://netlify.com
   - Sign up with GitHub
   - Click "New site from Git"
   - Select your repository

3. **Build Settings:**
   ```
   Build command: npm run build
   Publish directory: .next
   ```

4. **Add Environment Variables** (same as Vercel)

**Your site:** `https://your-project.netlify.app`

---

## 🥉 Option 3: Render

**Free Tier Includes:**
- ✅ 750 hours/month (enough for 24/7)
- ✅ Automatic HTTPS
- ✅ Free SSL
- ⚠️ Spins down after 15 min inactivity (wakes on request)

### Deploy to Render:

1. **Push to GitHub**

2. **Create Web Service:**
   - Go to https://render.com
   - Sign up with GitHub
   - Click "New +" → "Web Service"
   - Connect your repository

3. **Settings:**
   ```
   Build Command: npm install && npm run build
   Start Command: npm start
   Environment: Node
   ```

4. **Add Environment Variables**

**Your site:** `https://your-project.onrender.com`

---

## 🏅 Option 4: Railway

**Free Tier Includes:**
- ✅ $5 credit/month (usually enough for small apps)
- ✅ Automatic HTTPS
- ✅ No cold starts

### Deploy to Railway:

1. **Push to GitHub**

2. **Deploy:**
   - Go to https://railway.app
   - Sign up with GitHub
   - Click "New Project" → "Deploy from GitHub"
   - Select your repository

3. **Add Environment Variables**

**Your site:** `https://your-project.up.railway.app`

---

## 🆓 Database: MongoDB Atlas (Free Forever)

All hosting options above work with **MongoDB Atlas Free Tier**:

1. **Sign up:** https://www.mongodb.com/cloud/atlas
2. **Create Free Cluster** (M0 - 512MB)
3. **Get Connection String:**
   ```
   mongodb+srv://username:password@cluster.mongodb.net/household-donations
   ```
4. **Whitelist IP:** Add `0.0.0.0/0` for all IPs (or specific hosting IPs)

**Free Tier Includes:**
- ✅ 512MB storage
- ✅ Shared RAM and vCPU
- ✅ Perfect for small to medium apps

---

## 📊 Comparison Table

| Platform | Free Tier | Ease of Use | Best For |
|----------|-----------|-------------|----------|
| **Vercel** | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | Next.js apps |
| **Netlify** | ⭐⭐⭐⭐ | ⭐⭐⭐⭐ | Static + Serverless |
| **Render** | ⭐⭐⭐ | ⭐⭐⭐ | Full-stack apps |
| **Railway** | ⭐⭐⭐⭐ | ⭐⭐⭐⭐ | Any Node.js app |

---

## 🚀 Quick Start: Vercel (Recommended)

### Step-by-Step:

1. **Install Vercel CLI (optional but helpful):**
   ```bash
   npm i -g vercel
   ```

2. **Login:**
   ```bash
   vercel login
   ```

3. **Deploy:**
   ```bash
   vercel
   ```
   Follow the prompts, add environment variables when asked.

4. **Or use GitHub Integration:**
   - Push code to GitHub
   - Go to vercel.com
   - Import repository
   - Add environment variables
   - Deploy!

### Environment Variables to Set:

In Vercel Dashboard → Your Project → Settings → Environment Variables:

```
MONGODB_URI = mongodb+srv://user:pass@cluster.mongodb.net/household-donations
JWT_SECRET = your-super-secret-jwt-key
ADMIN_EMAIL = admin@example.com
ADMIN_PASSWORD = admin123
NEXT_PUBLIC_APP_NAME = Be a Santa This Christmas
NEXT_PUBLIC_PROJECT_NAME = Senior Citizen Home Project
```

---

## ⚠️ Important: Before Deploying

Since MongoDB is currently commented out for frontend testing:

1. **Uncomment MongoDB code** in all API routes
2. **Remove mock data imports**
3. **Test locally** with MongoDB first
4. **Then deploy**

See [BEFORE_DEPLOY.md](./BEFORE_DEPLOY.md) for details.

---

## 🎯 Recommended Setup

**Best Free Stack:**
- **Hosting:** Vercel (free, perfect for Next.js)
- **Database:** MongoDB Atlas (free tier)
- **Total Cost:** $0/month

**Why This Combo:**
- ✅ Zero cost
- ✅ Easy setup
- ✅ Automatic deployments
- ✅ Global CDN
- ✅ SSL included
- ✅ Scales automatically

---

## 📝 Deployment Checklist

- [ ] Code pushed to GitHub
- [ ] MongoDB Atlas account created
- [ ] MongoDB connection string ready
- [ ] Environment variables prepared
- [ ] MongoDB code uncommented (if you disabled it)
- [ ] Tested locally with MongoDB
- [ ] Chosen hosting platform
- [ ] Deployed!

---

## 🆘 Need Help?

- **Vercel Docs:** https://vercel.com/docs
- **Netlify Docs:** https://docs.netlify.com
- **Render Docs:** https://render.com/docs
- **MongoDB Atlas:** https://docs.atlas.mongodb.com

---

## 💡 Pro Tips

1. **Use Vercel** - It's made for Next.js, zero config needed
2. **Connect GitHub** - Automatic deployments on every push
3. **Use MongoDB Atlas** - Free tier is perfect for this project
4. **Set strong JWT_SECRET** - Generate with: `openssl rand -base64 32`
5. **Change default admin password** - Security first!

---

**🎉 Your website can be live and free in under 10 minutes!**

