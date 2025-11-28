# ⚡ Quick Deploy to Google Cloud Run

## Prerequisites Checklist

- [ ] Google Cloud account (free tier available)
- [ ] Google Cloud SDK installed (`gcloud`)
- [ ] Docker installed
- [ ] MongoDB Atlas account (free tier available)

## 5-Minute Deployment

### 1. Install Google Cloud SDK

**Windows:**
```powershell
# Download from: https://cloud.google.com/sdk/docs/install
# Or use Chocolatey:
choco install gcloudsdk
```

**Mac:**
```bash
brew install google-cloud-sdk
```

**Linux:**
```bash
# Follow: https://cloud.google.com/sdk/docs/install
```

### 2. Login and Setup

```bash
gcloud auth login
gcloud projects create household-donations-app
gcloud config set project household-donations-app
gcloud services enable cloudbuild.googleapis.com run.googleapis.com containerregistry.googleapis.com
```

### 3. Set Up MongoDB Atlas

1. Go to https://www.mongodb.com/cloud/atlas
2. Create free account
3. Create cluster (free M0)
4. Create database user
5. Get connection string
6. Whitelist IP: `0.0.0.0/0` (for Cloud Run)

### 4. Deploy (Choose One Method)

#### Method A: Using Deployment Script (Easiest)

**Windows (PowerShell):**
```powershell
$env:MONGODB_URI="mongodb+srv://user:pass@cluster.mongodb.net/household-donations"
$env:JWT_SECRET="your-secret-key-here"
.\deploy.ps1
```

**Mac/Linux:**
```bash
export MONGODB_URI="mongodb+srv://user:pass@cluster.mongodb.net/household-donations"
export JWT_SECRET="your-secret-key-here"
chmod +x deploy.sh
./deploy.sh
```

#### Method B: Manual Deployment

```bash
gcloud builds submit --config=cloudbuild.yaml \
  --substitutions=_MONGODB_URI="mongodb+srv://user:pass@cluster.mongodb.net/household-donations",\
_JWT_SECRET="your-secret-key",\
_ADMIN_EMAIL="admin@example.com",\
_ADMIN_PASSWORD="admin123",\
_NEXT_PUBLIC_APP_NAME="Be a Santa This Christmas",\
_NEXT_PUBLIC_PROJECT_NAME="Senior Citizen Home Project"
```

### 5. Get Your URL

After deployment, you'll see:
```
Service URL: https://household-donations-xxxxx-uc.a.run.app
```

### 6. Seed Database (Optional)

```bash
export MONGODB_URI="mongodb+srv://user:pass@cluster.mongodb.net/household-donations"
npm run seed
```

## Environment Variables

Set these in Cloud Run console or via command:

| Variable | Required | Example |
|----------|----------|---------|
| `MONGODB_URI` | ✅ Yes | `mongodb+srv://user:pass@cluster.mongodb.net/dbname` |
| `JWT_SECRET` | ✅ Yes | Generate with: `openssl rand -base64 32` |
| `ADMIN_EMAIL` | ⚠️ Recommended | `admin@example.com` |
| `ADMIN_PASSWORD` | ⚠️ Recommended | `admin123` |
| `NEXT_PUBLIC_APP_NAME` | ❌ Optional | `Be a Santa This Christmas` |
| `NEXT_PUBLIC_PROJECT_NAME` | ❌ Optional | `Senior Citizen Home Project` |

## Update After Changes

```bash
# Just run the deploy script again
./deploy.sh  # or .\deploy.ps1 on Windows
```

## View Logs

```bash
gcloud run services logs read household-donations --region=us-central1 --follow
```

## Cost

- **Free tier covers:** 2M requests/month, 360K GB-seconds
- **Estimated cost:** $0-5/month for small traffic
- **MongoDB Atlas:** Free tier available (512MB)

## Troubleshooting

**Build fails?**
- Check `Dockerfile` syntax
- Verify all dependencies in `package.json`

**App doesn't start?**
- Check environment variables in Cloud Run
- Verify MongoDB connection string
- Check logs: `gcloud run services logs read household-donations`

**Database errors?**
- Verify MongoDB Atlas IP whitelist
- Check connection string format
- Ensure database user has permissions

## Full Documentation

See [DEPLOY_GCP.md](./DEPLOY_GCP.md) for detailed instructions.

---

🎉 **Your app will be live in ~5 minutes!**

