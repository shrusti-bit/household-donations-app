#!/bin/bash

# Quick deployment script for Google Cloud Run
# Usage: ./deploy.sh

set -e

echo "🚀 Starting deployment to Google Cloud Run..."

# Check if gcloud is installed
if ! command -v gcloud &> /dev/null; then
    echo "❌ Error: gcloud CLI is not installed"
    echo "Install from: https://cloud.google.com/sdk/docs/install"
    exit 1
fi

# Check if Docker is installed
if ! command -v docker &> /dev/null; then
    echo "❌ Error: Docker is not installed"
    echo "Install from: https://www.docker.com/get-started"
    exit 1
fi

# Get project ID
PROJECT_ID=$(gcloud config get-value project 2>/dev/null)

if [ -z "$PROJECT_ID" ]; then
    echo "❌ Error: No Google Cloud project set"
    echo "Run: gcloud config set project YOUR_PROJECT_ID"
    exit 1
fi

echo "📦 Project ID: $PROJECT_ID"

# Check for required environment variables
if [ -z "$MONGODB_URI" ]; then
    echo "⚠️  Warning: MONGODB_URI not set"
    echo "Set it with: export MONGODB_URI='your-mongodb-uri'"
    read -p "Enter MongoDB URI: " MONGODB_URI
fi

if [ -z "$JWT_SECRET" ]; then
    echo "⚠️  Warning: JWT_SECRET not set"
    echo "Generating a random secret..."
    JWT_SECRET=$(openssl rand -base64 32)
    echo "Generated JWT_SECRET: $JWT_SECRET"
fi

# Set defaults if not provided
ADMIN_EMAIL=${ADMIN_EMAIL:-"admin@example.com"}
ADMIN_PASSWORD=${ADMIN_PASSWORD:-"admin123"}
NEXT_PUBLIC_APP_NAME=${NEXT_PUBLIC_APP_NAME:-"Be a Santa This Christmas"}
NEXT_PUBLIC_PROJECT_NAME=${NEXT_PUBLIC_PROJECT_NAME:-"Senior Citizen Home Project"}

echo "🔨 Building and deploying..."

# Submit build
gcloud builds submit --config=cloudbuild.yaml \
  --substitutions=_MONGODB_URI="$MONGODB_URI",\
_JWT_SECRET="$JWT_SECRET",\
_ADMIN_EMAIL="$ADMIN_EMAIL",\
_ADMIN_PASSWORD="$ADMIN_PASSWORD",\
_NEXT_PUBLIC_APP_NAME="$NEXT_PUBLIC_APP_NAME",\
_NEXT_PUBLIC_PROJECT_NAME="$NEXT_PUBLIC_PROJECT_NAME"

echo "✅ Deployment complete!"
echo "🌐 Your app should be available at:"
gcloud run services describe household-donations --region=us-central1 --format="value(status.url)"

