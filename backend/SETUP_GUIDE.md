# Backend Setup Guide - CORRECTED

## Prerequisites

1. **Node.js 18+** - Download from [nodejs.org](https://nodejs.org/)
2. **PostgreSQL** - Download from [postgresql.org](https://www.postgresql.org/download/)
3. **pnpm** - Install globally: `npm install -g pnpm`

## Quick Start

### 1. Install pnpm (if not already installed)
```bash
npm install -g pnpm
```

### 2. Navigate to the backend directory
```bash
cd "C:\Users\mcjam\Downloads\WORLD-SIM-main\WORLD-SIM-main\backend"
```

### 3. Install dependencies
```bash
pnpm install
```

### 4. Set up environment variables
Copy `env.example` to `.env` and update the values:
```bash
copy env.example .env
```

**IMPORTANT**: Update the `.env` file with your actual database credentials:
```env
DATABASE_URL="postgresql://your_username:your_password@localhost:5432/sports_manager_db"
JWT_SECRET="your-actual-secret-key-here"
```

### 5. Set up the database
```bash
# Generate Prisma client
pnpm db:generate

# Push schema to database
pnpm db:push

# Seed with initial data
pnpm db:seed
```

### 6. Start the development server
```bash
pnpm dev
```

The server will start on `http://localhost:5000`

## Troubleshooting

### "pnpm not recognized" error
- Install pnpm globally: `npm install -g pnpm`
- Or use npm instead: `npm install`, `npm run dev`, etc.

### Database connection error
- Ensure PostgreSQL is running
- Check your database credentials in `.env`
- Verify the database `sports_manager_db` exists

### Port already in use
- Change the PORT in `.env` file
- Or kill the process using port 5000

## Available Scripts

- `pnpm dev` - Start development server with hot reload
- `pnpm build` - Build for production
- `pnpm start` - Start production server
- `pnpm db:generate` - Generate Prisma client
- `pnpm db:push` - Push schema to database
- `pnpm db:seed` - Seed database with initial data
- `pnpm db:studio` - Open Prisma Studio (database GUI)

## Next Steps

After successful setup:
1. Test the API at `http://localhost:5000/api/fighters`
2. Check the database with `pnpm db:studio`
3. Integrate with your React frontend
4. Customize the schema and endpoints as needed
