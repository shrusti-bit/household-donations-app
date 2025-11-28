# 🚀 Deploy to Vercel (Free & Easy)

Vercel is the **easiest and best** option for hosting Next.js apps - it's made by the Next.js creators!

## Why Vercel?

- ✅ **100% Free** for personal projects
- ✅ **Zero Configuration** - works out of the box
- ✅ **Automatic Deployments** from GitHub
- ✅ **Global CDN** - fast worldwide
- ✅ **Free SSL** - HTTPS included
- ✅ **Perfect for Next.js** - built for it!

## Quick Deploy (5 Minutes)

### Method 1: GitHub Integration (Easiest)

1. **Push your code to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/household-donations.git
   git push -u origin main
   ```

2. **Go to Vercel:**
   - Visit https://vercel.com
   - Click "Sign Up" → Use GitHub
   - Authorize Vercel

3. **Import Project:**
   - Click "Add New..." → "Project"
   - Import your GitHub repository
   - Vercel auto-detects Next.js!

4. **Add Environment Variables:**
   Click "Environment Variables" and add:
   ```
   MONGODB_URI = mongodb+srv://user:pass@cluster.mongodb.net/household-donations
   JWT_SECRET = your-secret-key-here
   ADMIN_EMAIL = admin@example.com
   ADMIN_PASSWORD = admin123
   NEXT_PUBLIC_APP_NAME = Be a Santa This Christmas
   NEXT_PUBLIC_PROJECT_NAME = Senior Citizen Home Project
   ```

5. **Deploy:**
   - Click "Deploy"
   - Wait 2-3 minutes
   - Done! 🎉

**Your site:** `https://your-project.vercel.app`

---

### Method 2: Vercel CLI

1. **Install Vercel CLI:**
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
   
   Follow prompts:
   - Link to existing project? No
   - Project name? (press enter for default)
   - Directory? `./`
   - Override settings? No
   - Environment variables? Add them when prompted

4. **Production Deploy:**
   ```bash
   vercel --prod
   ```

---

## Environment Variables Setup

### In Vercel Dashboard:

1. Go to your project
2. Settings → Environment Variables
3. Add each variable:

| Variable | Value | Environment |
|----------|-------|-------------|
| `MONGODB_URI` | `mongodb+srv://...` | Production, Preview, Development |
| `JWT_SECRET` | `your-secret-key` | Production, Preview, Development |
| `ADMIN_EMAIL` | `admin@example.com` | Production, Preview, Development |
| `ADMIN_PASSWORD` | `admin123` | Production, Preview, Development |
| `NEXT_PUBLIC_APP_NAME` | `Be a Santa This Christmas` | Production, Preview, Development |
| `NEXT_PUBLIC_PROJECT_NAME` | `Senior Citizen Home Project` | Production, Preview, Development |

### Generate JWT Secret:

```bash
# Mac/Linux
openssl rand -base64 32

# Windows PowerShell
[Convert]::ToBase64String((1..32 | ForEach-Object { Get-Random -Maximum 256 }))
```

---

## MongoDB Atlas Setup (Free)

1. **Sign up:** https://www.mongodb.com/cloud/atlas
2. **Create Free Cluster:**
   - Choose "M0" (Free tier)
   - Select region closest to you
   - Click "Create Cluster"

3. **Create Database User:**
   - Database Access → Add New User
   - Username: `admin` (or your choice)
   - Password: Generate or set your own
   - Database User Privileges: "Atlas admin"

4. **Whitelist IP Addresses:**
   - Network Access → Add IP Address
   - Click "Allow Access from Anywhere" (0.0.0.0/0)
   - Or add Vercel IPs specifically

5. **Get Connection String:**
   - Click "Connect" on your cluster
   - Choose "Connect your application"
   - Copy the connection string
   - Replace `<password>` with your database password
   - Replace `<dbname>` with `household-donations`

   Example:
   ```
   mongodb+srv://admin:yourpassword@cluster0.xxxxx.mongodb.net/household-donations?retryWrites=true&w=majority
   ```

---

## After Deployment

### 1. Seed the Database (Optional):

Run locally with MongoDB connection:
```bash
export MONGODB_URI="mongodb+srv://user:pass@cluster.mongodb.net/household-donations"
npm run seed
```

### 2. Access Your Site:

- **Production:** `https://your-project.vercel.app`
- **Admin:** `https://your-project.vercel.app/admin`

### 3. Custom Domain (Optional):

1. Go to Project Settings → Domains
2. Add your domain
3. Follow DNS setup instructions

---

## Automatic Deployments

Vercel automatically deploys:
- ✅ Every push to `main` branch → Production
- ✅ Every pull request → Preview deployment
- ✅ Every commit → Preview URL

**No manual deployment needed!**

---

## Updating Your Site

Just push to GitHub:
```bash
git add .
git commit -m "Update content"
git push
```

Vercel automatically rebuilds and deploys! 🚀

---

## Free Tier Limits

**Vercel Free Tier:**
- ✅ Unlimited personal projects
- ✅ 100GB bandwidth/month
- ✅ Unlimited serverless function invocations
- ✅ 100GB-hours execution time
- ✅ Perfect for this project!

**MongoDB Atlas Free Tier:**
- ✅ 512MB storage
- ✅ Shared RAM/CPU
- ✅ Perfect for small-medium apps

**Total Cost: $0/month** 🎉

---

## Troubleshooting

### Build Fails?
- Check Vercel build logs
- Ensure all dependencies in `package.json`
- Verify environment variables are set

### Database Connection Errors?
- Check MongoDB Atlas IP whitelist
- Verify connection string format
- Check database user permissions

### App Doesn't Start?
- Check environment variables
- Review Vercel function logs
- Verify MongoDB connection

---

## ⚠️ Before Deploying

**Important:** If you commented out MongoDB for testing:

1. Uncomment MongoDB code in API routes
2. Remove mock data imports
3. Test locally first
4. Then deploy

See [BEFORE_DEPLOY.md](./BEFORE_DEPLOY.md) for details.

---

## 🎉 That's It!

Your website will be:
- ✅ Live and accessible worldwide
- ✅ HTTPS enabled (secure)
- ✅ Fast (global CDN)
- ✅ Auto-updating on every push
- ✅ **100% Free!**

**Deploy now:** https://vercel.com

