# 🚀 Supabase PostgreSQL Setup Guide

## Step 1: Get Supabase Connection Details

1. **Go to Supabase Dashboard**: https://supabase.com/dashboard
2. **Select Your Project** (or create a new one)
3. **Go to Settings > Database**
4. **Find Connection Info**:
   ```
   Host: db.your-project-ref.supabase.co
   Database: postgres
   Port: 5432 (direct) or 6543 (pooled)
   User: postgres
   Password: [your-password]
   ```

## Step 2: Update Environment Variables

Replace your `.env` file with actual Supabase credentials:

```env
# Node Environment
NODE_ENV=development

# Supabase PostgreSQL Connection
DATABASE_URL="postgresql://postgres.your-ref:[YOUR-PASSWORD]@aws-0-[region].pooler.supabase.com:6543/postgres?pgbouncer=true&connection_limit=1"

# Direct connection for migrations
DIRECT_URL="postgresql://postgres.your-ref:[YOUR-PASSWORD]@aws-0-[region].pooler.supabase.com:5432/postgres"

# JWT Secret
JWT_SECRET=super@123
```

**🔍 Where to find these values:**
- `your-ref`: Project Reference ID (in Supabase Dashboard URL)
- `[YOUR-PASSWORD]`: Your database password
- `[region]`: Your project region (e.g., us-east-1, eu-west-1)

## Step 3: Run Database Migration & Seeding

### Install Dependencies (if not already installed)
```bash
npm install
```

### Generate Prisma Client
```bash
npx prisma generate
```

### Run Migration (Creates Tables)
```bash
npx prisma db push
```

### Seed the Database
```bash
npx prisma db seed
```

## Step 4: Verify Database Setup

### Check Tables in Supabase
1. Go to **Supabase Dashboard > Table Editor**
2. You should see these tables:
   - `Tenant`
   - `User` 
   - `Note`

### Test Data Created
The seed script creates:

**Tenants:**
- Acme Corporation (`acme`)
- Globex Corporation (`globex`)

**Users:**
- `admin@acme.test` / `password` (Admin)
- `user@acme.test` / `password` (Member)
- `admin@globex.test` / `password` (Admin)
- `user@globex.test` / `password` (Member)

## Step 5: Deploy to Vercel

### Update Production Environment Variables
In **Vercel Dashboard > Your Project > Settings > Environment Variables**:

```env
DATABASE_URL=postgresql://postgres.your-ref:[YOUR-PASSWORD]@aws-0-[region].pooler.supabase.com:6543/postgres?pgbouncer=true&connection_limit=1

DIRECT_URL=postgresql://postgres.your-ref:[YOUR-PASSWORD]@aws-0-[region].pooler.supabase.com:5432/postgres

JWT_SECRET=your-production-jwt-secret

NODE_ENV=production
```

### Deploy
```bash
vercel --prod
```

## 🎯 Quick Commands Summary

```bash
# 1. Update environment variables in .env
# 2. Generate Prisma client
npx prisma generate

# 3. Push schema to database
npx prisma db push

# 4. Seed with test data
npx prisma db seed

# 5. Start development server
npm run dev
```

## 🔧 Troubleshooting

### Connection Issues
- Verify your connection string format
- Check if your IP is allowed (Supabase > Settings > Authentication > URL Configuration)
- Ensure password doesn't contain special characters that need URL encoding

### Migration Issues
```bash
# Reset database if needed (⚠️ DELETES ALL DATA)
npx prisma migrate reset --force

# Alternative: Push schema without migration files
npx prisma db push --force-reset
```

### Seeding Issues
```bash
# Run seed manually
npx tsx prisma/seed.ts

# Or with ts-node
npx ts-node prisma/seed.ts
```

## ✅ Success Indicators

✅ Tables created in Supabase  
✅ Seed data visible in Supabase Table Editor  
✅ Application connects without errors  
✅ Login works with test credentials  
✅ Notes can be created and viewed  

---

**🎉 Once completed, your SaaS Notes Application will be running on Supabase PostgreSQL!**