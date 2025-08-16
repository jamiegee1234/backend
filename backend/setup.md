# Backend Setup Guide

This guide will help you set up the Sports Manager Backend API.

## Prerequisites

- Node.js 18+ installed
- PostgreSQL 12+ installed and running
- pnpm (recommended) or npm

## Step 1: Install Dependencies

```bash
cd backend
pnpm install
```

## Step 2: Environment Configuration

1. Copy the environment example file:
```bash
cp env.example .env
```

2. Edit `.env` with your database credentials:
```bash
# Database Configuration
DATABASE_URL="postgresql://username:password@localhost:5432/sports_manager_db"

# Server Configuration
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:3000

# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key-here
JWT_EXPIRES_IN=7d
JWT_REFRESH_SECRET=your-super-secret-refresh-key-here
JWT_REFRESH_EXPIRES_IN=30d
```

## Step 3: Database Setup

1. Create a PostgreSQL database:
```sql
CREATE DATABASE sports_manager_db;
```

2. Generate Prisma client:
```bash
pnpm db:generate
```

3. Push the schema to your database:
```bash
pnpm db:push
```

4. Seed the database with sample data:
```bash
pnpm db:seed
```

## Step 4: Start Development Server

```bash
pnpm dev
```

The server will start on `http://localhost:5000`

## Step 5: Verify Setup

1. Check the health endpoint:
```bash
curl http://localhost:5000/health
```

2. Check the API documentation:
```bash
curl http://localhost:5000/api
```

## Available Scripts

- `pnpm dev` - Start development server with hot reload
- `pnpm build` - Build for production
- `pnpm start` - Start production server
- `pnpm db:generate` - Generate Prisma client
- `pnpm db:push` - Push schema changes
- `pnpm db:migrate` - Run migrations
- `pnpm db:seed` - Seed database
- `pnpm db:studio` - Open Prisma Studio

## Database Management

### Prisma Studio
To view and edit your database through a web interface:
```bash
pnpm db:studio
```

### Reset Database
To completely reset your database:
```bash
pnpm db:push --force-reset
pnpm db:seed
```

## Troubleshooting

### Common Issues

1. **Database Connection Error**
   - Verify PostgreSQL is running
   - Check DATABASE_URL in .env
   - Ensure database exists

2. **Port Already in Use**
   - Change PORT in .env
   - Kill process using port 5000

3. **Prisma Errors**
   - Run `pnpm db:generate` after schema changes
   - Check database connection
   - Verify schema.prisma syntax

### Getting Help

- Check the README.md for detailed documentation
- Review error logs in the console
- Check Prisma documentation for database issues

## Next Steps

1. **Frontend Integration**: Connect your React frontend to the API
2. **Authentication**: Implement user registration and login
3. **Testing**: Add unit and integration tests
4. **Deployment**: Prepare for production deployment

## Development Workflow

1. Make changes to schema.prisma
2. Run `pnpm db:generate` to update Prisma client
3. Run `pnpm db:push` to apply schema changes
4. Test your changes
5. Commit and push your code
