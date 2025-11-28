# 🚀 Quick Setup to Run the Website

## Step 1: Install Node.js (if not installed)

1. Download Node.js from: https://nodejs.org/
2. Install the LTS version (recommended)
3. Restart your terminal/command prompt after installation

## Step 2: Verify Installation

Open a new terminal and run:
```bash
node --version
npm --version
```

Both commands should show version numbers.

## Step 3: Install Dependencies

In the project directory, run:
```bash
cd C:\Users\Shrusti\Desktop\Web
npm install
```

## Step 4: Set Up MongoDB

### Option A: Local MongoDB
1. Install MongoDB from: https://www.mongodb.com/try/download/community
2. Start MongoDB service
3. Use connection string: `mongodb://localhost:27017/household-donations`

### Option B: MongoDB Atlas (Cloud - Free)
1. Go to: https://www.mongodb.com/cloud/atlas
2. Create a free account
3. Create a cluster
4. Get your connection string
5. Update `.env.local` with your connection string

## Step 5: Create Environment File

Create a file named `.env.local` in the project root with:
```env
MONGODB_URI=mongodb://localhost:27017/household-donations
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production-12345
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=admin123
NEXT_PUBLIC_APP_NAME=Household Donations
NEXT_PUBLIC_PROJECT_NAME=Community House Project
UPI_QR_CODE_URL=/images/upi-qr.png
```

## Step 6: Seed Database (Optional)

```bash
npm run seed
```

## Step 7: Run the Development Server

```bash
npm run dev
```

## Step 8: Open in Browser

- **Public Website**: http://localhost:3000
- **Admin Dashboard**: http://localhost:3000/admin
  - Email: `admin@example.com`
  - Password: `admin123`

---

**Note**: If you see any errors, make sure:
- Node.js is installed and in PATH
- MongoDB is running (if using local)
- All dependencies are installed (`npm install` completed successfully)
- `.env.local` file exists with correct values

