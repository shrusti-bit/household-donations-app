# 🚀 Deploy to Google Cloud - Step by Step Guide

This guide will help you deploy your website to **Google Cloud Run** (Google's web hosting service).

## 📋 Prerequisites

Before you start, you need:

1. **Google Account** - Sign up at https://cloud.google.com/ (free $300 credit for new users!)
2. **Google Cloud SDK** - Install from https://cloud.google.com/sdk/docs/install
3. **MongoDB Atlas Account** - Free at https://www.mongodb.com/cloud/atlas

---

## Step 1: Install Google Cloud SDK

### Windows:
1. Download installer from: https://cloud.google.com/sdk/docs/install#windows
2. Run the installer
3. Open PowerShell and verify:
   ```powershell
   gcloud --version
   ```

### Mac:
```bash
# Using Homebrew
brew install google-cloud-sdk

# Or download from: https://cloud.google.com/sdk/docs/install#mac
```

### Linux:
```bash
# Follow instructions at: https://cloud.google.com/sdk/docs/install#linux
```

---

## Step 2: Login and Create Project

```bash
# Login to Google Cloud
gcloud auth login

# Create a new project (or use existing)
gcloud projects create household-donations-app --name="Household Donations"

# Set it as your active project
gcloud config set project household-donations-app

# Enable required services
gcloud services enable cloudbuild.googleapis.com
gcloud services enable run.googleapis.com
gcloud services enable containerregistry.googleapis.com
```

**Note:** Replace `household-donations-app` with your preferred project name.

---

## Step 3: Set Up MongoDB Atlas (Free Database)

1. **Go to:** https://www.mongodb.com/cloud/atlas
2. **Sign up** for free account
3. **Create a Free Cluster:**
   - Click "Build a Database"
   - Choose "M0" (Free tier)
   - Select region closest to you
   - Click "Create"
4. **Create Database User:**
   - Go to "Database Access"
   - Click "Add New Database User"
   - Username: `admin` (or your choice)
   - Password: Create a strong password (save it!)
   - Database User Privileges: "Atlas admin"
   - Click "Add User"
5. **Whitelist IP Addresses:**
   - Go to "Network Access"
   - Click "Add IP Address"
   - Click "Allow Access from Anywhere" (0.0.0.0/0)
   - Click "Confirm"
6. **Get Connection String:**
   - Go to "Database" → Click "Connect" on your cluster
   - Choose "Connect your application"
   - Copy the connection string
   - Replace `<password>` with your database password
   - Replace `<dbname>` with `household-donations`

   **Example:**
   ```
   mongodb+srv://admin:yourpassword@cluster0.xxxxx.mongodb.net/household-donations?retryWrites=true&w=majority
   ```

---

## Step 4: Prepare Environment Variables

You'll need these values:

| Variable | Description | Example |
|----------|-------------|---------|
| `MONGODB_URI` | Your MongoDB connection string | `mongodb+srv://admin:pass@cluster.mongodb.net/household-donations` |
| `JWT_SECRET` | Secret key for authentication | Generate with: `openssl rand -base64 32` |
| `ADMIN_EMAIL` | Admin login email | `admin@example.com` |
| `ADMIN_PASSWORD` | Admin login password | `admin123` (change this!) |
| `NEXT_PUBLIC_APP_NAME` | App name | `Be a Santa This Christmas` |
| `NEXT_PUBLIC_PROJECT_NAME` | Project name | `Senior Citizen Home Project` |

**Generate JWT Secret:**

**Windows (PowerShell):**
```powershell
[Convert]::ToBase64String((1..32 | ForEach-Object { Get-Random -Maximum 256 }))
```

**Mac/Linux:**
```bash
openssl rand -base64 32
```

---

## Step 5: Deploy to Google Cloud Run

### Option A: Using Deployment Script (Easiest)

**Windows (PowerShell):**
```powershell
# Set environment variables
$env:MONGODB_URI="mongodb+srv://admin:password@cluster.mongodb.net/household-donations"
$env:JWT_SECRET="your-generated-secret-key"
$env:ADMIN_EMAIL="admin@example.com"
$env:ADMIN_PASSWORD="admin123"
$env:NEXT_PUBLIC_APP_NAME="Be a Santa This Christmas"
$env:NEXT_PUBLIC_PROJECT_NAME="Senior Citizen Home Project"

# Run deployment script
.\deploy.ps1
```

**Mac/Linux:**
```bash
# Set environment variables
export MONGODB_URI="mongodb+srv://admin:password@cluster.mongodb.net/household-donations"
export JWT_SECRET="your-generated-secret-key"
export ADMIN_EMAIL="admin@example.com"
export ADMIN_PASSWORD="admin123"
export NEXT_PUBLIC_APP_NAME="Be a Santa This Christmas"
export NEXT_PUBLIC_PROJECT_NAME="Senior Citizen Home Project"

# Make script executable
chmod +x deploy.sh

# Run deployment script
./deploy.sh
```

### Option B: Manual Deployment

```bash
# Build and deploy
gcloud builds submit --config=cloudbuild.yaml \
  --substitutions=_MONGODB_URI="mongodb+srv://admin:pass@cluster.mongodb.net/household-donations",\
_JWT_SECRET="your-secret-key",\
_ADMIN_EMAIL="admin@example.com",\
_ADMIN_PASSWORD="admin123",\
_NEXT_PUBLIC_APP_NAME="Be a Santa This Christmas",\
_NEXT_PUBLIC_PROJECT_NAME="Senior Citizen Home Project"
```

---

## Step 6: Get Your Website URL

After deployment completes, you'll see output like:

```
Service URL: https://household-donations-xxxxx-uc.a.run.app
```

**Your website is now live!** 🎉

You can also get the URL anytime with:
```bash
gcloud run services describe household-donations --region=us-central1 --format="value(status.url)"
```

---

## Step 7: Seed the Database (Optional)

To add sample items to your database:

```bash
# Set MongoDB URI
export MONGODB_URI="mongodb+srv://admin:password@cluster.mongodb.net/household-donations"

# Run seed script
npm run seed
```

---

## Step 8: Access Your Website

- **Public Website:** `https://your-service-url.run.app`
- **Admin Dashboard:** `https://your-service-url.run.app/admin`
  - Login with your `ADMIN_EMAIL` and `ADMIN_PASSWORD`

---

## 🔄 Updating Your Website

When you make changes:

1. **Update code locally**
2. **Run deployment again:**
   ```bash
   # Using script
   ./deploy.sh  # or .\deploy.ps1
   
   # Or manually
   gcloud builds submit --config=cloudbuild.yaml --substitutions=...
   ```

The website will automatically update!

---

## 💰 Cost Information

**Google Cloud Run Free Tier:**
- ✅ 2 million requests/month
- ✅ 360,000 GB-seconds
- ✅ 200,000 CPU-seconds
- ✅ Perfect for small to medium traffic

**MongoDB Atlas Free Tier:**
- ✅ 512MB storage
- ✅ Shared RAM/CPU
- ✅ Free forever

**Estimated Monthly Cost:** $0-5 (usually free for small apps!)

---

## 🛠️ Troubleshooting

### Build Fails?
```bash
# Check build logs
gcloud builds list --limit=1
gcloud builds log [BUILD_ID]
```

### Website Not Loading?
```bash
# Check service status
gcloud run services describe household-donations --region=us-central1

# View logs
gcloud run services logs read household-donations --region=us-central1
```

### Database Connection Error?
- Verify MongoDB Atlas IP whitelist includes `0.0.0.0/0`
- Check connection string format
- Verify database user password is correct

### Environment Variables Not Working?
```bash
# Update environment variables
gcloud run services update household-donations \
  --region=us-central1 \
  --set-env-vars="MONGODB_URI=your-uri,JWT_SECRET=your-secret"
```

---

## 📝 Quick Reference Commands

```bash
# View all services
gcloud run services list

# View service details
gcloud run services describe household-donations --region=us-central1

# View logs
gcloud run services logs read household-donations --region=us-central1 --follow

# Update environment variables
gcloud run services update household-donations \
  --region=us-central1 \
  --set-env-vars="KEY=value"

# Delete service (if needed)
gcloud run services delete household-donations --region=us-central1
```

---

## 🎯 Summary

1. ✅ Install Google Cloud SDK
2. ✅ Create Google Cloud project
3. ✅ Set up MongoDB Atlas
4. ✅ Deploy with `./deploy.sh` or `.\deploy.ps1`
5. ✅ Get your URL
6. ✅ Seed database (optional)
7. ✅ Done! Your website is live!

---

## 🆘 Need Help?

- **Google Cloud Docs:** https://cloud.google.com/run/docs
- **MongoDB Atlas Docs:** https://docs.atlas.mongodb.com
- **Check logs:** `gcloud run services logs read household-donations --region=us-central1`

---

**🎉 Your website will be live in about 10-15 minutes!**

