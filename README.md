# Household Donations Web Application

A full-stack web application for collecting donations of household items for a community house project. Supports both full-item sponsorships and partial monetary contributions.

## 🎯 Features

### Public Website (Donor View)
- **Items List**: Display all items needed with details, pricing, and funding progress
- **Donation Form**: 
  - Donor information (name, email)
  - Donation amount input
  - Anonymous donation option
  - UPI QR code display
  - Transaction reference number input
  - Payment confirmation
- **Real-time Progress**: Shows collected amount, remaining amount, and funding status
- **Donor Recognition**: Displays donor names (or "Anonymous") for funded items
- **Filter Options**: Filter items by status (All, Available, Fully Funded)

### Admin Dashboard
- **Authentication**: Secure admin login system
- **Items Management**:
  - Add new items
  - Edit existing items
  - Delete items
  - Set single/multi-donor mode
  - Set total amount required
- **Donations Management**:
  - View all donations with details
  - Filter by status (Pending, Verified, Rejected)
  - Verify or reject donations manually
  - Download certificates for verified donations
- **Auto-Funding**: Items automatically marked as "Funded" when full amount is reached

### Additional Features
- **PDF Certificate Generation**: Auto-generated appreciation certificates for donors
- **Payment Verification**: Manual verification system for UPI transactions
- **Duplicate Prevention**: Prevents duplicate transaction references
- **Responsive Design**: Mobile-friendly UI built with Tailwind CSS

## 🛠️ Technology Stack

- **Frontend**: Next.js 14, React, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes
- **Database**: MongoDB
- **Authentication**: JWT with HTTP-only cookies
- **Form Validation**: React Hook Form + Zod
- **PDF Generation**: PDFKit

## 📋 Prerequisites

- Node.js 18+ and npm/yarn
- MongoDB (local or cloud instance like MongoDB Atlas)
- Git

## 🚀 Setup Instructions

### 1. Clone the Repository

```bash
git clone <repository-url>
cd household-donations-app
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Environment Variables

Create a `.env.local` file in the root directory:

```env
# MongoDB Connection
MONGODB_URI=mongodb://localhost:27017/household-donations
# Or use MongoDB Atlas:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/household-donations

# JWT Secret for Admin Authentication
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production

# Admin Credentials (for initial setup)
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=admin123

# App Configuration
NEXT_PUBLIC_APP_NAME=Household Donations
NEXT_PUBLIC_PROJECT_NAME=Community House Project

# UPI QR Code (Base64 or URL)
UPI_QR_CODE_URL=/images/upi-qr.png
```

**Important**: 
- Change `JWT_SECRET` to a strong random string in production
- Update `ADMIN_EMAIL` and `ADMIN_PASSWORD` to your preferred credentials
- Replace `MONGODB_URI` with your MongoDB connection string

### 4. Set Up MongoDB

#### Option A: Local MongoDB
1. Install MongoDB locally
2. Start MongoDB service
3. Use connection string: `mongodb://localhost:27017/household-donations`

#### Option B: MongoDB Atlas (Cloud)
1. Create a free account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a cluster
3. Get your connection string
4. Update `MONGODB_URI` in `.env.local`

### 5. Seed the Database (Optional)

Run the seed script to create sample items and admin account:

```bash
npm run seed
```

This will:
- Create an admin account (using credentials from `.env.local`)
- Add 6 sample household items
- Clear any existing data

### 6. Add UPI QR Code

1. Generate your UPI QR code
2. Save it as `public/images/upi-qr.png`
3. Or update `UPI_QR_CODE_URL` in `.env.local` to point to your QR code

### 7. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 8. Access Admin Dashboard

Navigate to [http://localhost:3000/admin](http://localhost:3000/admin) and login with:
- Email: `admin@example.com` (or your configured email)
- Password: `admin123` (or your configured password)

## 📁 Project Structure

```
household-donations-app/
├── app/
│   ├── api/              # API routes
│   │   ├── auth/         # Authentication endpoints
│   │   ├── items/        # Item CRUD operations
│   │   ├── donations/    # Donation management
│   │   └── certificate/  # PDF certificate generation
│   ├── admin/            # Admin dashboard page
│   ├── layout.tsx        # Root layout
│   ├── page.tsx          # Public homepage
│   └── globals.css       # Global styles
├── components/           # React components
│   ├── AdminDashboard.tsx
│   ├── AdminLogin.tsx
│   ├── DonationForm.tsx
│   ├── DonationManagement.tsx
│   └── ItemManagement.tsx
├── lib/                 # Utility functions
│   ├── db.ts           # MongoDB connection
│   ├── auth.ts         # Authentication utilities
│   └── models.ts       # TypeScript interfaces
├── scripts/
│   └── seed.ts         # Database seeding script
├── public/
│   └── images/         # Static assets (add UPI QR here)
├── .env.example        # Environment variables template
├── package.json
├── tsconfig.json
└── README.md
```

## 🔐 Security Notes

1. **JWT Secret**: Always use a strong, random JWT secret in production
2. **Admin Password**: Change default admin password immediately
3. **MongoDB**: Use authentication for MongoDB in production
4. **HTTPS**: Deploy with HTTPS enabled
5. **Environment Variables**: Never commit `.env.local` to version control

## 🧪 Testing the Application

1. **Public Flow**:
   - Visit homepage
   - Browse items
   - Click "Donate Now" on an item
   - Fill donation form
   - Submit (transaction will be pending)

2. **Admin Flow**:
   - Login to admin dashboard
   - View pending donations
   - Verify donations manually
   - Download certificates
   - Manage items (add/edit/delete)

## 🚢 Deployment

### Vercel (Recommended - Free & Easiest)

**The easiest way to deploy - 100% free!**

- **Quick Guide**: [DEPLOY_VERCEL.md](./DEPLOY_VERCEL.md) - 5-minute deployment
- **Free Hosting Guide**: [FREE_HOSTING.md](./FREE_HOSTING.md) - All free options

**Deploy in 3 steps:**
1. Push code to GitHub
2. Import to Vercel (vercel.com)
3. Add environment variables → Deploy!

**Your site:** `https://your-project.vercel.app` (free forever!)

### Google Cloud Run (Web Hosting)

**Complete Guide:** [GOOGLE_CLOUD_DEPLOY.md](./GOOGLE_CLOUD_DEPLOY.md) - Step-by-step instructions

**Quick Steps:**
1. Install Google Cloud SDK
2. Create project: `gcloud projects create household-donations-app`
3. Set up MongoDB Atlas (free)
4. Run: `./deploy.sh` (or `.\deploy.ps1` on Windows)
5. Get your URL!

**Your site:** `https://your-service-url.run.app`

The app is configured for Google Cloud Run deployment. See detailed instructions:

- **Quick Start**: [QUICK_DEPLOY.md](./QUICK_DEPLOY.md) - 5-minute deployment guide
- **Full Guide**: [DEPLOY_GCP.md](./DEPLOY_GCP.md) - Complete deployment documentation
- **Before Deploying**: [BEFORE_DEPLOY.md](./BEFORE_DEPLOY.md) - Important pre-deployment steps

**Quick Deploy:**
```bash
# Set environment variables
export MONGODB_URI="mongodb+srv://user:pass@cluster.mongodb.net/household-donations"
export JWT_SECRET="your-secret-key"

# Deploy
./deploy.sh  # or .\deploy.ps1 on Windows
```

### Other Platforms

The app can also be deployed to:
- **Vercel** - Push to GitHub and import
- **Netlify** - Connect GitHub repo
- **AWS Amplify** - Connect repository
- **DigitalOcean App Platform** - Use Dockerfile
- **Self-hosted** - Use Dockerfile with Node.js

**Remember to**:
- Set all environment variables
- Use production MongoDB instance (MongoDB Atlas recommended)
- Update `NEXT_PUBLIC_*` variables for your domain
- **Re-enable MongoDB code** (see BEFORE_DEPLOY.md) if you disabled it for testing

## 📝 API Endpoints

### Public Endpoints
- `GET /api/items` - Get all items
- `GET /api/items/[id]` - Get single item
- `POST /api/donations` - Create donation
- `GET /api/certificate/[donationId]` - Download certificate

### Admin Endpoints (Requires Authentication)
- `POST /api/auth/login` - Admin login
- `POST /api/auth/logout` - Admin logout
- `GET /api/auth/check` - Check auth status
- `POST /api/items` - Create item
- `PUT /api/items/[id]` - Update item
- `DELETE /api/items/[id]` - Delete item
- `GET /api/donations` - Get all donations
- `POST /api/donations/[id]/verify` - Verify/reject donation

## 🐛 Troubleshooting

### MongoDB Connection Issues
- Verify MongoDB is running
- Check connection string format
- Ensure network access (for Atlas)

### Authentication Issues
- Clear browser cookies
- Check JWT_SECRET is set
- Verify admin credentials

### PDF Generation Issues
- Ensure PDFKit is installed
- Check server logs for errors

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📧 Support

For issues and questions, please open an issue on GitHub.

---

**Built with ❤️ for community house projects**

