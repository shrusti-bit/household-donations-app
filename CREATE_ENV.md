# 📝 Create Your .env.local File

## Quick Setup

1. **Copy the template:**
   ```powershell
   # Windows PowerShell
   Copy-Item env.template .env.local
   ```

   ```bash
   # Mac/Linux
   cp env.template .env.local
   ```

2. **Edit `.env.local`** and update the values:
   - Your MongoDB URI is already set (with URL-encoded password)
   - Generate a JWT_SECRET (see below)
   - Change ADMIN_EMAIL and ADMIN_PASSWORD

## Generate JWT Secret

**Windows PowerShell:**
```powershell
[Convert]::ToBase64String((1..32 | ForEach-Object { Get-Random -Maximum 256 }))
```

**Mac/Linux:**
```bash
openssl rand -base64 32
```

**Or use Node.js (if installed):**
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
```

## Your MongoDB Connection String

Your MongoDB password contains special characters that need URL encoding:
- Original: `<Shelter@project>`
- Encoded: `%3CShelter%40project%3E`

The connection string in the template is already correctly encoded.

## Environment Variables Explained

| Variable | Required | Description |
|----------|----------|-------------|
| `MONGODB_URI` | ✅ Yes | Your MongoDB connection string |
| `JWT_SECRET` | ✅ Yes | Secret key for admin authentication (min 32 chars) |
| `ADMIN_EMAIL` | ⚠️ Recommended | Admin login email |
| `ADMIN_PASSWORD` | ⚠️ Recommended | Admin login password |
| `NEXT_PUBLIC_APP_NAME` | ❌ Optional | App name (shown on website) |
| `NEXT_PUBLIC_PROJECT_NAME` | ❌ Optional | Project name (shown on website) |
| `UPI_QR_CODE_URL` | ❌ Optional | Path to UPI QR code image |

## Important Notes

- ✅ `.env.local` is already in `.gitignore` - your secrets won't be committed
- ✅ Never commit `.env.local` to Git
- ✅ For production (Vercel/Cloud), set these in the platform's environment variables
- ✅ Change default admin credentials before deploying

## After Creating .env.local

1. Restart your development server:
   ```bash
   npm run dev
   ```

2. Test the connection:
   ```bash
   npm run seed
   ```

3. Access admin:
   - Go to: http://localhost:3000/admin
   - Login with your ADMIN_EMAIL and ADMIN_PASSWORD

