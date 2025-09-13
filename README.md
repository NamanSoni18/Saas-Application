# 🚀 Multi-Tenant SaaS Notes Application

A secure, scalable **production-ready** multi-tenant SaaS application built with **Next.js 15**, featuring role-based access control, subscription management, **interactive note modals**, **user invitation system**, and **Supabase PostgreSQL** backend.

> **✅ Status: Production Ready** | **🌐 Deployed on Vercel** | **🗄️ Powered by Supabase PostgreSQL** | **📋 Interactive UI** | **👥 User Management**

## 🌟 Architecture Overview

### Multi-Tenancy Approach: Shared Schema with Tenant ID Column

This application uses a **shared schema** approach for multi-tenancy, where:
- All tenants share the same **Supabase PostgreSQL** database and schema
- Data isolation is enforced through a `tenantId` column in each table  
- Every query includes tenant filtering to ensure strict data separation
- This approach is cost-effective, easier to maintain, and provides excellent performance
- **Hydration-optimized**: Client-side rendering prevents server-client mismatch issues

**🎯 Benefits:**
- ✅ Lower operational overhead (single database to maintain)
- ✅ Cost-effective for multiple tenants  
- ✅ Easier to backup and maintain
- ✅ Excellent performance with Supabase's optimizations
- ✅ Built-in connection pooling and scaling
- ✅ Optimized for client-side interactivity

**🔒 Data Isolation:**
- All API endpoints enforce tenant-based filtering
- JWT tokens include tenant information
- Middleware ensures requests are scoped to the correct tenant
- Database queries always include `tenantId` conditions

## 🚀 Features

### 1. 🏢 Multi-Tenancy
- **✅ Supported Tenants:** Acme Corporation and Globex Corporation
- **🔒 Strict Data Isolation:** Each tenant can only access their own data
- **🎯 Tenant-Scoped Operations:** All CRUD operations are automatically scoped to the user's tenant
- **⚡ High Performance:** Powered by Supabase PostgreSQL with connection pooling

### 2. 🔐 Authentication & Authorization
- **🛡️ JWT-based Authentication:** Secure token-based authentication using jose library
- **👥 Role-Based Access Control:**
  - **🔧 Admin:** Can create/edit/delete notes, **invite users**, and upgrade subscriptions
  - **👤 Member:** Can create/edit/delete notes only
- **🧪 Predefined Test Accounts:** Ready-to-use accounts for testing

### 3. 💰 Subscription Management
- **🆓 Free Plan:** Limited to 3 notes per tenant
- **⭐ Pro Plan:** Unlimited notes
- **📈 Upgrade Functionality:** Admins can upgrade their tenant to Pro plan
- **⏱️ Real-time Limit Enforcement:** Note creation blocked when limit reached

### 4. 📝 Interactive Notes Management
- **✨ Full CRUD Operations:** Create, Read, Update, Delete notes
- **🏢 Tenant Isolation:** Users only see notes from their tenant  
- **👨‍💼 User Attribution:** Each note shows who created it
- **📱 Rich UI:** Modern, responsive interface with Tailwind CSS
- **🔍 Smart Truncation:** Long notes are truncated with "..." in dashboard view
- **🎯 Click-to-View:** Click any note card to open in interactive popup modal
- **📋 Full-Screen Modal:** View complete note content without truncation
- **✏️ In-Modal Editing:** Edit notes directly in the popup with live preview
- **💾 Auto-Save:** Real-time save/cancel functionality with validation
- **🗑️ Secure Delete:** Delete notes from modal with confirmation dialog
- **👤 Permission Control:** Only note owners can edit/delete their notes
- **📱 Mobile Optimized:** Responsive modals work perfectly on all devices

### 5. 👥 Advanced User Management (Admin Only)
- **📧 User Invitation System:** Admins can invite new users to their tenant
- **🎛️ Role Assignment:** Assign Admin or Member roles during invitation
- **� Secure Password Setup:** Generate or set temporary passwords for new users
- **🔄 Auto-Generated Passwords:** One-click secure password generation
- **📋 Invitation Modal:** Clean, intuitive interface for user invitations
- **✅ Real-time Validation:** Email format and password strength validation
- **⚡ Instant Updates:** Dashboard refreshes automatically after user actions
- **🚫 Duplicate Prevention:** System prevents duplicate email invitations

## 🔌 API Endpoints

### ❤️ Health Check
```
GET /api/health
```
**Returns:** `{ "status": "ok" }`
**Purpose:** System health monitoring for automated testing

### 🔐 Authentication  
```
POST /api/auth/login
Body: { "email": "string", "password": "string" }
```
**Returns:** JWT token with user and tenant information
**Features:** Secure password validation, tenant assignment, role identification

### 📝 Interactive Notes Management
```
GET    /api/notes           # List all notes (tenant-scoped)
POST   /api/notes           # Create a new note
GET    /api/notes/:id       # Get specific note (for modal display)
PUT    /api/notes/:id       # Update note (in-modal editing)  
DELETE /api/notes/:id       # Delete note (from modal)
```
**All endpoints:** Automatically scoped to user's tenant
**Features:** Real-time updates, permission validation, content sanitization

### 🏢 Tenant Management
```
POST /api/tenants/:slug/upgrade    # Upgrade tenant to Pro (Admin only)
```
**Features:** Plan upgrade, note limit removal, localStorage sync

### 👥 User Management & Invitations
```
POST /api/users/invite             # Invite new user to tenant (Admin only)
Body: { 
  "email": "string", 
  "password": "string", 
  "role": "admin|member" 
}
```
**Returns:** User invitation confirmation with user details
**Features:** Email validation, duplicate prevention, role assignment, secure password handling

## 👥 Test Accounts

All test accounts use the password: `password`

| Email | Role | Tenant | Description |
|-------|------|--------|-------------|
| `admin@acme.test` | 🔧 Admin | Acme | Can manage notes and upgrade subscription |
| `user@acme.test` | 👤 Member | Acme | Can only manage notes |
| `admin@globex.test` | 🔧 Admin | Globex | Can manage notes and upgrade subscription |
| `user@globex.test` | 👤 Member | Globex | Can only manage notes |

## 🛠️ Technology Stack

- **🌐 Framework:** Next.js 15 with App Router & Turbopack
- **🗄️ Database:** Supabase PostgreSQL (Production) 
- **⚡ ORM:** Prisma with connection pooling
- **🔐 Authentication:** JWT with jose library  
- **🎨 Styling:** Tailwind CSS v4
- **📝 Language:** TypeScript
- **🚀 Deployment:** Vercel
- **🔧 Build Tool:** Turbopack (Next.js 15)
- **📱 UI Components:** Custom React components with Tailwind
- **🎯 Rendering:** Client-side optimized with hydration handling
- **🔒 Security:** bcrypt password hashing, JWT token validation
- **📊 State Management:** React hooks with local state

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- Git
- Supabase account (for database)

### 1. 📦 Clone and Install
```bash
git clone https://github.com/NamanSoni18/Saas-Application.git
cd assignment-yardstick
npm install
```

### 2. 🔧 Environment Setup  
Create `.env` file in the root directory:
```env
NODE_ENV=development

# Supabase PostgreSQL Connection
DATABASE_URL="postgresql://postgres.your-ref:[YOUR-PASSWORD]@aws-0-region.pooler.supabase.com:6543/postgres?pgbouncer=true"

# Direct connection for migrations  
DIRECT_URL="postgresql://postgres.your-ref:[YOUR-PASSWORD]@aws-0-region.pooler.supabase.com:5432/postgres"

# JWT Secret (change in production)
JWT_SECRET=super@123
```

### 3. 🗄️ Database Setup (Supabase)
```bash
# Push schema to Supabase
npm run db:push

# Seed test data (run only once)
npm run db:seed
```

### 4. 🎯 Start Development
```bash
npm run dev
```

### 5. 🌐 Access Application
- **Local:** http://localhost:3000
- **Production:** Your Vercel deployment URL

## 📊 Database Schema

### 🏢 Tenants
- `id`: Unique identifier (CUID)
- `name`: Display name (e.g., "Acme Corporation") 
- `slug`: URL-friendly identifier (e.g., "acme")
- `plan`: Subscription plan - "free" | "pro"
- `noteLimit`: Maximum notes allowed (3 for free, unlimited for pro)
- `createdAt`: Tenant creation timestamp
- `updatedAt`: Last modification timestamp

### 👥 Users  
- `id`: Unique identifier (CUID)
- `email`: Login email (unique across all tenants)
- `password`: Bcrypt hashed password
- `role`: User role - "admin" | "member" 
- `tenantId`: Foreign key to tenant (for data isolation)
- `createdAt`: User creation timestamp
- `updatedAt`: Last modification timestamp

### 📝 Notes
- `id`: Unique identifier (CUID)
- `title`: Note title
- `content`: Note content
- `userId`: Foreign key to user (note creator)
- `tenantId`: Foreign key to tenant (for data isolation)  
- `createdAt`: Note creation timestamp
- `updatedAt`: Last modification timestamp

## 🔒 Security Features

### 🛡️ Data Isolation
- ✅ Every database query includes tenant filtering
- ✅ JWT tokens embed tenant information  
- ✅ Middleware validates tenant access
- ✅ Zero cross-tenant data leakage possible
- ✅ Supabase Row Level Security (RLS) compatible

### 🔐 Authentication Security  
- ✅ Passwords hashed with bcrypt (10 rounds)
- ✅ JWT tokens with expiration using jose library
- ✅ Secure headers and CORS configuration
- ✅ Role-based permission checking
- ✅ Protected API routes with middleware

### 🌐 API Security
- ✅ Request validation and sanitization
- ✅ Error handling without information disclosure  
- ✅ Built-in rate limiting with Vercel
- ✅ Tenant isolation at every endpoint
- ✅ TypeScript for compile-time safety

## 🚀 Deployment & Production

### ✅ Current Deployment Status
- **🌐 Platform:** Vercel (Production Ready)
- **🗄️ Database:** Supabase PostgreSQL  
- **🔄 CI/CD:** Automatic deployment on push to main
- **📊 Monitoring:** Vercel Analytics & Supabase Dashboard

### 🛠️ Production Configuration

**Environment Variables (Vercel Dashboard):**
```env
NODE_ENV=production
DATABASE_URL=postgresql://postgres.your-ref:[PASSWORD]@aws-0-region.pooler.supabase.com:6543/postgres?pgbouncer=true
DIRECT_URL=postgresql://postgres.your-ref:[PASSWORD]@aws-0-region.pooler.supabase.com:5432/postgres
JWT_SECRET=your-super-secure-production-jwt-secret
```

**Build Process:**  
```bash
# Vercel automatically runs:
npm run vercel-build
# Which executes: prisma db push && prisma generate && next build
```

**🎯 Production Features:**
- ✅ Automatic database schema synchronization
- ✅ Optimized Next.js build with Turbopack
- ✅ Supabase connection pooling for high performance
- ✅ CDN-optimized static assets
- ✅ Serverless function optimization

## 🧪 Testing & Quality Assurance

### ✅ Automated Testing Support
The application supports comprehensive automated testing through:
- ❤️ **Health endpoint monitoring** (`GET /api/health`)
- 🔐 **Authentication endpoint testing** (`POST /api/auth/login`)
- 📝 **CRUD operation validation** (Notes endpoints with modal functionality)
- 🔒 **Tenant isolation verification** (Cross-tenant data access prevention)
- 👥 **Role-based access testing** (Admin vs Member permissions)
- 💰 **Subscription limit enforcement testing** (Free plan limits)
- 📧 **User invitation testing** (Admin user management capabilities)
- 🔍 **Interactive modal functionality** (Note popup, editing, deletion workflows)
- 📱 **Responsive design testing** (Mobile and desktop modal interactions)
- 🎯 **Permission-based UI testing** (Edit/delete button visibility based on ownership)
- 📏 **Content truncation testing** (Large notes display in dashboard vs modal)
- ⚡ **Real-time updates testing** (Modal changes reflect in dashboard immediately)

### 🎯 Available NPM Scripts
```bash
npm run dev              # Start development server
npm run build            # Build for production
npm run start            # Start production server  
npm run lint             # Run ESLint
npm run db:push          # Push schema to database
npm run db:seed          # Seed test data
npm run setup-supabase   # Complete Supabase setup
```

### 🌐 CORS Configuration
The application includes CORS middleware to allow cross-origin requests, essential for:
- Automated testing frameworks
- Dashboard integrations  
- Third-party API access
- Frontend-backend separation
- Development and production environment compatibility
- Mobile app integrations
- Webhook and callback support

### 🎯 Quality Assurance Features
- **🔐 JWT Token Validation:** Secure API access with proper token verification
- **🏢 Tenant Isolation:** Prevents cross-tenant data access
- **🛡️ Input Sanitization:** All user inputs properly validated and sanitized
- **⚠️ Error Handling:** Comprehensive error responses with proper HTTP codes
- **📊 Request Logging:** Built-in request/response logging for debugging
- **🔄 State Management:** Consistent UI state across modal and dashboard views

## 📈 Performance & Scaling

### ⚡ Current Performance Benefits
- **🗄️ Supabase PostgreSQL:** Enterprise-grade performance
- **🔄 Connection Pooling:** Optimized database connections
- **⚡ Turbopack:** Lightning-fast development builds  
- **🌐 Vercel Edge:** Global CDN distribution
- **📦 Next.js 15:** Latest performance optimizations

### 🚀 Future Scaling Options
- **🔍 Database Indexing:** Optimize query performance
- **📊 Read Replicas:** Scale read operations
- **💾 Caching Layer:** Redis for session/data caching
- **🏗️ Microservices:** Split into domain-specific services
- **📈 Horizontal Scaling:** Multiple Supabase instances

### 🎯 Current Architecture Benefits
- ✅ **Single Database:** Reduced complexity and cost
- ✅ **Efficient Resource Use:** Shared infrastructure
- ✅ **Simplified Maintenance:** One database to manage
- ✅ **Automatic Backups:** Built-in Supabase backups
- ✅ **Real-time Capabilities:** Supabase real-time subscriptions ready

## 🚀 Deployment Guide

### 📡 Production Deployment (Vercel)
```bash
# 1. Connect to Vercel
npx vercel

# 2. Set environment variables in Vercel dashboard
# - DATABASE_URL
# - DIRECT_URL  
# - JWT_SECRET

# 3. Deploy
npx vercel --prod
```

### 🔧 Environment Configuration
Ensure these variables are set in your production environment:
- `DATABASE_URL`: Your Supabase connection string with pooling
- `DIRECT_URL`: Direct Supabase connection (for migrations)
- `JWT_SECRET`: Strong secret for JWT token signing (min 32 chars)
- `NODE_ENV`: Set to "production"

### 📊 Production Checklist
- ✅ Database schema deployed (`npm run db:push`)
- ✅ Environment variables configured
- ✅ JWT secret is strong and unique
- ✅ Supabase RLS policies active
- ✅ CORS configuration tested
- ✅ SSL/TLS certificates configured (automatic with Vercel)
- ✅ Domain configured and DNS pointing correctly

### 🔍 Monitoring & Maintenance
- **📈 Vercel Analytics:** Built-in performance monitoring
- **🗄️ Supabase Dashboard:** Database health and query performance
- **🚨 Error Tracking:** Monitor application logs in Vercel
- **🔐 Security Updates:** Regular dependency updates via GitHub Dependabot
- **💾 Database Backups:** Automatic via Supabase (daily for Pro plans)

## 🤝 Contributing

We welcome contributions! Please follow these steps:

1. **🍴 Fork the repository**
2. **🌿 Create a feature branch:** `git checkout -b feature/amazing-feature`  
3. **✅ Make changes with proper testing**
4. **📝 Commit changes:** `git commit -m 'Add amazing feature'`
5. **🚀 Push to branch:** `git push origin feature/amazing-feature`
6. **🔄 Submit a pull request**

### 🧹 Code Standards
- ✅ Follow TypeScript strict mode
- ✅ Use ESLint configuration  
- ✅ Ensure proper tenant isolation
- ✅ Add proper error handling
- ✅ Update tests for new features

## � Troubleshooting

### Common Issues & Solutions

#### 🔐 Authentication Problems
**Issue:** "Invalid token" errors
**Solution:** 
- Check JWT_SECRET matches in all environments
- Verify token expiration (24-hour default)
- Clear browser local storage and re-login

#### 🗄️ Database Connection Issues
**Issue:** "Database connection failed"  
**Solution:**
- Verify DATABASE_URL format and credentials
- Check Supabase project status
- Ensure connection pooling is enabled
- Test with DIRECT_URL for migrations

#### 🚫 CORS Errors
**Issue:** "CORS policy blocked" in browser
**Solution:**
- Verify API routes include CORS headers
- Check domain configuration in production
- Test with different browsers/incognito mode

#### 🏢 Tenant Isolation Problems
**Issue:** Users seeing other tenants' data
**Solution:**
- Verify JWT token includes correct tenantId
- Check Prisma queries include tenant filtering
- Test with different user accounts

#### 🔄 Modal/UI Issues
**Issue:** Modals not opening or data not updating
**Solution:**
- Check browser console for JavaScript errors
- Verify API endpoints are responding correctly
- Clear browser cache and reload
- Test with different screen sizes

#### 📱 Hydration Warnings (Development)
**Issue:** React hydration mismatch warnings
**Solution:**
- These are suppressed in layout.tsx
- Usually related to localStorage access during SSR
- Safe to ignore in development if functionality works

### 🆘 Getting Help
1. **📖 Check this documentation** for common solutions
2. **🔍 Search existing GitHub issues** 
3. **🐛 Create a new issue** with detailed error information
4. **💬 Join discussions** for community support
5. **📧 Contact support** for urgent production issues

## �📄 License

MIT License - see [LICENSE](LICENSE) file for details.

## 🔗 Links & Resources

- **📚 GitHub Repository:** https://github.com/NamanSoni18/Saas-Application
- **🌐 Live Demo:** [Your Vercel Deployment URL]
- **🗄️ Database:** Supabase PostgreSQL
- **🚀 Hosting:** Vercel Platform
- **📖 Next.js 15:** https://nextjs.org/docs
- **🔧 Prisma ORM:** https://prisma.io/docs  
- **☁️ Supabase:** https://supabase.com/docs

## 📞 Support

For questions and support:
- 🐛 **Issues:** [GitHub Issues](https://github.com/NamanSoni18/Saas-Application/issues)
- 📧 **Email:** [Your Email]
- 💬 **Discussions:** [GitHub Discussions](https://github.com/NamanSoni18/Saas-Application/discussions)

---

**🎉 Built with ❤️ using Next.js 15, Supabase PostgreSQL, and Vercel**

> **Ready for production!** This application demonstrates enterprise-level multi-tenant SaaS architecture with modern technologies.
