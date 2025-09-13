# Multi-Tenant SaaS Notes Application

A secure, scalable multi-tenant SaaS application built with Next.js, featuring role-based access control and subscription management.

## Architecture Overview

### Multi-Tenancy Approach: Shared Schema with Tenant ID Column

This application uses a **shared schema** approach for multi-tenancy, where:
- All tenants share the same database and schema
- Data isolation is enforced through a `tenantId` column in each table
- Every query includes tenant filtering to ensure strict data separation
- This approach is cost-effective, easier to maintain, and provides good performance for most use cases

**Benefits:**
- Lower operational overhead (single database to maintain)
- Cost-effective for multiple tenants
- Easier to backup and maintain
- Good performance with proper indexing

**Data Isolation:**
- All API endpoints enforce tenant-based filtering
- JWT tokens include tenant information
- Middleware ensures requests are scoped to the correct tenant
- Database queries always include `tenantId` conditions

## Features

### 1. Multi-Tenancy
- **Supported Tenants:** Acme Corporation and Globex Corporation
- **Strict Data Isolation:** Each tenant can only access their own data
- **Tenant-Scoped Operations:** All CRUD operations are automatically scoped to the user's tenant

### 2. Authentication & Authorization
- **JWT-based Authentication:** Secure token-based authentication
- **Role-Based Access Control:**
  - **Admin:** Can create/edit/delete notes, invite users, and upgrade subscriptions
  - **Member:** Can create/edit/delete notes only
- **Predefined Test Accounts:** Ready-to-use accounts for testing

### 3. Subscription Management
- **Free Plan:** Limited to 3 notes per tenant
- **Pro Plan:** Unlimited notes
- **Upgrade Functionality:** Admins can upgrade their tenant to Pro plan
- **Real-time Limit Enforcement:** Note creation blocked when limit reached

### 4. Notes Management
- **Full CRUD Operations:** Create, Read, Update, Delete notes
- **Tenant Isolation:** Users only see notes from their tenant
- **User Attribution:** Each note shows who created it
- **Rich UI:** Modern, responsive interface

## API Endpoints

### Health Check
```
GET /api/health
```
Returns: `{ "status": "ok" }`

### Authentication
```
POST /api/auth/login
Body: { "email": "string", "password": "string" }
```

### Notes Management
```
GET    /api/notes           # List all notes (tenant-scoped)
POST   /api/notes           # Create a new note
GET    /api/notes/:id       # Get specific note
PUT    /api/notes/:id       # Update note
DELETE /api/notes/:id       # Delete note
```

### Tenant Management
```
POST /api/tenants/:slug/upgrade    # Upgrade tenant to Pro (Admin only)
```

## Test Accounts

All accounts use the password: `password`

| Email | Role | Tenant | Description |
|-------|------|--------|-------------|
| admin@acme.test | Admin | Acme | Can manage notes and upgrade subscription |
| user@acme.test | Member | Acme | Can only manage notes |
| admin@globex.test | Admin | Globex | Can manage notes and upgrade subscription |
| user@globex.test | Member | Globex | Can only manage notes |

## Technology Stack

- **Framework:** Next.js 15 with App Router
- **Database:** SQLite (development) / PostgreSQL (production)
- **ORM:** Prisma
- **Authentication:** JWT with jose library
- **Styling:** Tailwind CSS
- **Language:** TypeScript
- **Deployment:** Vercel

## Local Development Setup

1. **Clone and Install:**
   ```bash
   git clone <repository-url>
   cd assignment-yardstick
   npm install
   ```

2. **Environment Setup:**
   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

3. **Database Setup:**
   ```bash
   npx prisma migrate dev --name init
   npx tsx prisma/seed.ts
   ```

4. **Start Development Server:**
   ```bash
   npm run dev
   ```

5. **Access Application:**
   Open [http://localhost:3000](http://localhost:3000)

## Database Schema

### Tenants
- `id`: Unique identifier
- `name`: Display name
- `slug`: URL-friendly identifier
- `plan`: "free" or "pro"
- `noteLimit`: Maximum notes allowed

### Users
- `id`: Unique identifier
- `email`: Login email (unique)
- `password`: Hashed password
- `role`: "admin" or "member"
- `tenantId`: Foreign key to tenant

### Notes
- `id`: Unique identifier
- `title`: Note title
- `content`: Note content
- `userId`: Foreign key to user (creator)
- `tenantId`: Foreign key to tenant (for isolation)

## Security Features

### Data Isolation
- Every database query includes tenant filtering
- JWT tokens embed tenant information
- Middleware validates tenant access
- No cross-tenant data leakage possible

### Authentication Security
- Passwords hashed with bcrypt
- JWT tokens with expiration
- Secure headers and CORS configuration
- Role-based permission checking

### API Security
- Request validation and sanitization
- Error handling without information disclosure
- Rate limiting considerations
- Tenant isolation at every endpoint

## Deployment

The application is configured for Vercel deployment:

1. **Environment Variables:**
   - `DATABASE_URL`: Database connection string
   - `JWT_SECRET`: Secret key for JWT signing

2. **Build Process:**
   - Automatic database migration on build
   - Prisma client generation
   - Next.js optimization

3. **Production Considerations:**
   - Use PostgreSQL for production database
   - Configure proper CORS settings
   - Set up monitoring and logging
   - Regular database backups

## CORS Configuration

The application includes CORS middleware to allow cross-origin requests, essential for automated testing and dashboard integration.

## Testing Strategy

The application supports automated testing through:
- Health endpoint monitoring
- Authentication endpoint testing
- CRUD operation validation
- Tenant isolation verification
- Role-based access testing
- Subscription limit enforcement testing

## Scaling Considerations

### Current Architecture Benefits:
- Single database reduces complexity
- Efficient resource utilization
- Simplified backup and maintenance

### Future Scaling Options:
- Database sharding by tenant
- Read replicas for improved performance
- Caching layer (Redis)
- Microservices architecture for larger scale

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make changes with proper testing
4. Submit a pull request

## License

MIT License - see LICENSE file for details
