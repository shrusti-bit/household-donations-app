# ⚠️ Important: Before Deploying to Google Cloud

## Re-enable MongoDB

Since we commented out MongoDB for frontend testing, you need to **uncomment the MongoDB code** before deploying to production.

### Files to Update:

1. **`lib/db.ts`** - Uncomment the MongoDB connection code
2. **`app/api/items/route.ts`** - Uncomment MongoDB queries, remove mock data imports
3. **`app/api/donations/route.ts`** - Uncomment MongoDB queries, remove mock data imports
4. **`app/api/items/[id]/route.ts`** - Uncomment MongoDB queries
5. **`app/api/donations/[id]/verify/route.ts`** - Uncomment MongoDB queries
6. **`app/api/certificate/[donationId]/route.ts`** - Uncomment MongoDB queries
7. **`app/api/auth/login/route.ts`** - Uncomment admin authentication
8. **`app/api/auth/check/route.ts`** - Uncomment authentication check

### Quick Fix:

Search for `// MONGODB COMMENTED OUT` in all API route files and uncomment the MongoDB code, removing the mock data fallbacks.

### Or Use This Command (Linux/Mac):

```bash
# Find all files with commented MongoDB code
grep -r "// MONGODB COMMENTED OUT" app/api lib/

# Then manually uncomment in each file
```

### After Uncommenting:

1. Test locally with MongoDB:
   ```bash
   # Set MongoDB URI
   export MONGODB_URI="mongodb://localhost:27017/household-donations"
   # Or use MongoDB Atlas
   export MONGODB_URI="mongodb+srv://user:pass@cluster.mongodb.net/household-donations"
   
   # Run locally
   npm run dev
   ```

2. Verify everything works

3. Then deploy to Google Cloud

---

**Note:** The mock data files (`lib/mockData.ts`) can stay for development, but production should use MongoDB.

