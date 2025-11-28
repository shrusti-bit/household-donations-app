# Quick Start Guide

## 🚀 Get Started in 5 Minutes

### 1. Install Dependencies
```bash
npm install
```

### 2. Set Up Environment
Copy `.env.example` to `.env.local` and fill in your values:
```bash
# Windows
copy .env.example .env.local

# Mac/Linux
cp .env.example .env.local
```

**Minimum required variables:**
```env
MONGODB_URI=mongodb://localhost:27017/household-donations
JWT_SECRET=change-this-to-a-random-string
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=admin123
```

### 3. Start MongoDB
Make sure MongoDB is running on your system.

### 4. Seed Database (Optional)
```bash
npm run seed
```

### 5. Run Development Server
```bash
npm run dev
```

### 6. Access the App
- **Public Site**: http://localhost:3000
- **Admin Dashboard**: http://localhost:3000/admin
  - Email: `admin@example.com` (or your configured email)
  - Password: `admin123` (or your configured password)

## 📝 Next Steps

1. **Add UPI QR Code**: Place your UPI QR code image at `public/images/upi-qr.png`
2. **Customize**: Update app name and project name in `.env.local`
3. **Add Items**: Use the admin dashboard to add items or use the seed script
4. **Test Donation Flow**: Make a test donation and verify it in admin panel

## 🐛 Common Issues

### MongoDB Connection Error
- Ensure MongoDB is installed and running
- Check your `MONGODB_URI` is correct
- For MongoDB Atlas, ensure your IP is whitelisted

### Port Already in Use
- Change the port: `npm run dev -- -p 3001`

### Module Not Found
- Delete `node_modules` and `.next` folders
- Run `npm install` again

## 📚 Full Documentation
See [README.md](./README.md) for complete documentation.

