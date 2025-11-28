# 🔧 Troubleshooting Guide

## Client-Side Exception Error

If you see "Application error: a client-side exception has occurred", check the following:

### 1. Check Browser Console

Open browser DevTools (F12) and check the Console tab for the actual error message.

### 2. Common Issues & Solutions

#### Issue: API Routes Not Working
**Error:** `Failed to fetch` or `Network error`

**Solution:**
- Check if environment variables are set in Vercel
- Go to Vercel Dashboard → Your Project → Settings → Environment Variables
- Ensure `MONGODB_URI` is set correctly
- Redeploy after adding variables

#### Issue: MongoDB Connection Error
**Error:** `Please add your Mongo URI to environment variables`

**Solution:**
- Set `MONGODB_URI` in Vercel environment variables
- Format: `mongodb+srv://username:password@cluster.mongodb.net/database-name`
- URL-encode special characters in password:
  - `@` = `%40`
  - `<` = `%3C`
  - `>` = `%3E`

#### Issue: Environment Variables Not Available
**Error:** `process.env is undefined` or variables are `undefined`

**Solution:**
- Only `NEXT_PUBLIC_*` variables are available on client-side
- Server-side variables (like `MONGODB_URI`) are only available in API routes
- Set variables in Vercel and redeploy

#### Issue: Build Succeeds but App Crashes
**Error:** Runtime error in browser

**Solution:**
1. Check Vercel Function Logs:
   - Vercel Dashboard → Your Project → Functions tab
   - Look for error messages

2. Check MongoDB Atlas:
   - Verify cluster is running
   - Check IP whitelist (should include Vercel IPs or 0.0.0.0/0)
   - Verify database user credentials

3. Test API Routes:
   - Visit: `https://your-app.vercel.app/api/items`
   - Should return JSON (even if empty array)

### 3. Quick Fixes

#### Clear Browser Cache
```bash
# Hard refresh
Ctrl+Shift+R (Windows/Linux)
Cmd+Shift+R (Mac)
```

#### Check Environment Variables in Vercel
1. Go to Vercel Dashboard
2. Select your project
3. Settings → Environment Variables
4. Verify all required variables are set:
   - `MONGODB_URI`
   - `JWT_SECRET`
   - `ADMIN_EMAIL`
   - `ADMIN_PASSWORD`
   - `NEXT_PUBLIC_APP_NAME` (optional)
   - `NEXT_PUBLIC_PROJECT_NAME` (optional)

#### Test MongoDB Connection
```bash
# Test locally first
npm run dev
# Visit http://localhost:3000/api/items
# Should return items or empty array
```

### 4. Debug Steps

1. **Check Vercel Logs:**
   ```bash
   # Install Vercel CLI
   npm i -g vercel
   
   # View logs
   vercel logs
   ```

2. **Test API Endpoints:**
   - `/api/items` - Should return items
   - `/api/auth/check` - Should return auth status
   - `/api/donations` - Should require auth

3. **Check Network Tab:**
   - Open DevTools → Network tab
   - Reload page
   - Check which requests are failing
   - Look at response status codes

### 5. Common Error Messages

| Error | Cause | Solution |
|-------|-------|----------|
| `Failed to fetch` | API route error | Check Vercel function logs |
| `MongoDB connection error` | Wrong URI or network issue | Verify MONGODB_URI, check IP whitelist |
| `Unauthorized` | Auth token missing/invalid | Login again |
| `Cannot read property of undefined` | Missing data | Check API response |
| `Module not found` | Missing dependency | Run `npm install` |

### 6. Still Having Issues?

1. **Check Vercel Deployment Logs:**
   - Vercel Dashboard → Deployments → Click on latest deployment
   - Check "Build Logs" and "Function Logs"

2. **Test Locally:**
   ```bash
   # Make sure .env.local exists
   npm run dev
   # Test at http://localhost:3000
   ```

3. **Verify MongoDB:**
   - Test connection string in MongoDB Compass
   - Verify database exists
   - Check user permissions

4. **Check Browser Console:**
   - Open DevTools (F12)
   - Console tab shows exact error
   - Network tab shows failed requests

---

## Need More Help?

- Check Vercel documentation: https://vercel.com/docs
- MongoDB Atlas docs: https://docs.atlas.mongodb.com
- Next.js docs: https://nextjs.org/docs

