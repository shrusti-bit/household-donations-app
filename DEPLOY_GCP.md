# 🚀 Deploy to Google Cloud Platform (Cloud Run)

This guide will help you deploy the Household Donations app to Google Cloud Run.

## Prerequisites

1. **Google Cloud Account** - Sign up at https://cloud.google.com/
2. **Google Cloud SDK (gcloud)** - Install from https://cloud.google.com/sdk/docs/install
3. **Docker** - Install from https://www.docker.com/get-started
4. **MongoDB** - Set up MongoDB Atlas (free tier available) at https://www.mongodb.com/cloud/atlas

## Step 1: Set Up Google Cloud Project

```bash
# Login to Google Cloud
gcloud auth login

# Create a new project (or use existing)
gcloud projects create household-donations-app --name="Household Donations"

# Set the project as default
gcloud config set project household-donations-app

# Enable required APIs
gcloud services enable cloudbuild.googleapis.com
gcloud services enable run.googleapis.com
gcloud services enable containerregistry.googleapis.com
```

## Step 2: Set Up MongoDB Atlas (Recommended)

1. Go to https://www.mongodb.com/cloud/atlas
2. Create a free account
3. Create a new cluster (free tier M0)
4. Create a database user
5. Get your connection string (looks like: `mongodb+srv://username:password@cluster.mongodb.net/dbname`)
6. Whitelist IP addresses (or use 0.0.0.0/0 for Cloud Run)

## Step 3: Configure Environment Variables

Set up your environment variables in Google Cloud:

```bash
# Set environment variables as substitution variables
gcloud builds submit --config=cloudbuild.yaml \
  --substitutions=_MONGODB_URI="mongodb+srv://user:pass@cluster.mongodb.net/household-donations",\
_JWT_SECRET="your-super-secret-jwt-key-change-this",\
_ADMIN_EMAIL="admin@example.com",\
_ADMIN_PASSWORD="admin123",\
_NEXT_PUBLIC_APP_NAME="Be a Santa This Christmas",\
_NEXT_PUBLIC_PROJECT_NAME="Senior Citizen Home Project"
```

**OR** set them in Cloud Run after deployment:

```bash
gcloud run services update household-donations \
  --region=us-central1 \
  --set-env-vars="MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/household-donations,JWT_SECRET=your-secret-key,ADMIN_EMAIL=admin@example.com,ADMIN_PASSWORD=admin123,NEXT_PUBLIC_APP_NAME=Be a Santa This Christmas,NEXT_PUBLIC_PROJECT_NAME=Senior Citizen Home Project"
```

## Step 4: Build and Deploy

### Option A: Using Cloud Build (Recommended)

```bash
# Submit build to Cloud Build
gcloud builds submit --config=cloudbuild.yaml \
  --substitutions=_MONGODB_URI="your-mongodb-uri",\
_JWT_SECRET="your-jwt-secret",\
_ADMIN_EMAIL="admin@example.com",\
_ADMIN_PASSWORD="admin123",\
_NEXT_PUBLIC_APP_NAME="Be a Santa This Christmas",\
_NEXT_PUBLIC_PROJECT_NAME="Senior Citizen Home Project"
```

### Option B: Manual Deployment

```bash
# Build the Docker image
docker build -t gcr.io/household-donations-app/household-donations .

# Push to Google Container Registry
docker push gcr.io/household-donations-app/household-donations

# Deploy to Cloud Run
gcloud run deploy household-donations \
  --image gcr.io/household-donations-app/household-donations \
  --platform managed \
  --region us-central1 \
  --allow-unauthenticated \
  --set-env-vars="MONGODB_URI=your-mongodb-uri,JWT_SECRET=your-secret,ADMIN_EMAIL=admin@example.com,ADMIN_PASSWORD=admin123"
```

## Step 5: Access Your Application

After deployment, you'll get a URL like:
```
https://household-donations-xxxxx-uc.a.run.app
```

## Step 6: Seed the Database (Optional)

You can seed the database by running the seed script locally with your MongoDB connection string:

```bash
# Set environment variable
export MONGODB_URI="mongodb+srv://user:pass@cluster.mongodb.net/household-donations"

# Run seed script
npm run seed
```

## Step 7: Set Up Custom Domain (Optional)

1. Go to Cloud Run console
2. Click on your service
3. Go to "Manage Custom Domains"
4. Map your domain

## Environment Variables Reference

| Variable | Description | Example |
|----------|-------------|---------|
| `MONGODB_URI` | MongoDB connection string | `mongodb+srv://user:pass@cluster.mongodb.net/dbname` |
| `JWT_SECRET` | Secret key for JWT tokens | `your-super-secret-key` |
| `ADMIN_EMAIL` | Admin login email | `admin@example.com` |
| `ADMIN_PASSWORD` | Admin login password | `admin123` |
| `NEXT_PUBLIC_APP_NAME` | App name (public) | `Be a Santa This Christmas` |
| `NEXT_PUBLIC_PROJECT_NAME` | Project name (public) | `Senior Citizen Home Project` |

## Updating the Application

To update your deployed application:

```bash
# Rebuild and redeploy
gcloud builds submit --config=cloudbuild.yaml \
  --substitutions=_MONGODB_URI="your-mongodb-uri",...
```

## Monitoring and Logs

View logs:
```bash
gcloud run services logs read household-donations --region=us-central1
```

View in console:
- Go to Cloud Run in GCP Console
- Click on your service
- Go to "Logs" tab

## Cost Estimation

**Cloud Run Pricing:**
- Free tier: 2 million requests/month, 360,000 GB-seconds, 200,000 CPU-seconds
- After free tier: ~$0.40 per million requests, $0.0000025 per GB-second

**MongoDB Atlas:**
- Free tier (M0): 512MB storage, shared CPU
- Perfect for small to medium applications

**Estimated monthly cost for small traffic:** $0-5 (within free tiers)

## Troubleshooting

### Build fails
- Check Dockerfile syntax
- Ensure all dependencies are in package.json
- Check Cloud Build logs

### App doesn't start
- Check environment variables are set correctly
- Verify MongoDB connection string
- Check Cloud Run logs

### Database connection errors
- Verify MongoDB Atlas IP whitelist includes Cloud Run IPs
- Check MongoDB connection string format
- Ensure database user has correct permissions

## Security Best Practices

1. **Never commit `.env` files** - Already in `.gitignore`
2. **Use strong JWT_SECRET** - Generate with: `openssl rand -base64 32`
3. **Change default admin credentials** - Use strong password
4. **Enable Cloud Run authentication** (optional) - Remove `--allow-unauthenticated` flag
5. **Use MongoDB Atlas IP whitelist** - Restrict to Cloud Run IPs if possible

## Support

For issues:
- Check Cloud Run logs
- Check MongoDB Atlas connection
- Verify environment variables
- Review Cloud Build logs

---

**Your app will be live at:** `https://household-donations-xxxxx-uc.a.run.app`

🎉 Happy Deploying!

