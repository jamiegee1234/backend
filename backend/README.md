# Sports Manager Backend API

A robust, type-safe backend API for the Sports Manager Game, built with Node.js, Express, TypeScript, Prisma, and PostgreSQL.

## 🚀 Features

- **Full TypeScript Support** - End-to-end type safety
- **Prisma ORM** - Type-safe database operations with PostgreSQL
- **Zod Validation** - Runtime request validation
- **JWT Authentication** - Secure user authentication and authorization
- **WebSocket Support** - Real-time updates for fight events
- **Rate Limiting** - API protection against abuse
- **Comprehensive Error Handling** - Consistent error responses
- **Background Jobs** - Automated notifications and health checks
- **Role-Based Access Control** - Multi-role system (Promoter, Fighter, Observer, Admin)

## 🏗️ Architecture

```
/backend
├── /src
│   ├── /controllers    # Request handlers
│   ├── /services       # Business logic
│   ├── /routes         # API route definitions
│   ├── /middleware     # Custom middleware
│   ├── /types          # Shared TypeScript types
│   ├── /schemas        # Zod validation schemas
│   ├── /lib            # Database and utility functions
│   └── server.ts       # Main server file
├── /prisma
│   ├── schema.prisma   # Database schema
│   └── seed.ts         # Database seeding
└── package.json
```

## 🛠️ Tech Stack

- **Runtime**: Node.js 18+
- **Framework**: Express.js
- **Language**: TypeScript
- **Database**: PostgreSQL
- **ORM**: Prisma
- **Validation**: Zod
- **Authentication**: JWT + bcrypt
- **Real-time**: Socket.io
- **Background Jobs**: node-cron
- **Security**: Helmet, CORS, Rate Limiting

## 📋 Prerequisites

- Node.js 18+ 
- PostgreSQL 12+
- pnpm (recommended) or npm

## 🚀 Quick Start

### 1. Clone and Install Dependencies

```bash
cd backend
pnpm install
```

### 2. Environment Setup

```bash
cp env.example .env
# Edit .env with your database credentials and other settings
```

### 3. Database Setup

```bash
# Generate Prisma client
pnpm db:generate

# Push schema to database (development)
pnpm db:push

# Or run migrations (production)
pnpm db:migrate

# Seed the database with sample data
pnpm db:seed
```

### 4. Start Development Server

```bash
pnpm dev
```

The server will start on `http://localhost:5000`

## 🗄️ Database Schema

### Core Entities

- **Users** - Authentication and role management
- **Fighters** - Athlete profiles with attributes
- **Events** - Fight scheduling and management
- **Referees** - Official assignments
- **Medical Records** - Health tracking
- **Notifications** - System alerts and updates
- **Timeline Events** - Pre-fight activities

### Key Features

- **Fighter Attributes**: Technical, mental, and physical skills (1-100 scale)
- **Weight Classes**: 10 standard boxing weight divisions
- **Medical Tracking**: Comprehensive health monitoring
- **Event Timeline**: Structured pre-fight activities
- **Role-Based Access**: Different permissions for different user types

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/refresh` - Token refresh

### Fighters
- `GET /api/fighters` - List fighters with filtering
- `GET /api/fighters/:id` - Get fighter details
- `POST /api/fighters` - Create new fighter
- `PUT /api/fighters/:id` - Update fighter
- `DELETE /api/fighters/:id` - Retire fighter

### Events
- `GET /api/events` - List events
- `POST /api/events/create` - Create new event
- `GET /api/events/:id/timeline` - Get event timeline
- `PUT /api/events/:id` - Update event

### Medical
- `GET /api/medical/fighter/:id` - Get fighter medical history
- `POST /api/medical` - Create medical record
- `PUT /api/medical/:id` - Update medical record

### Notifications
- `GET /api/notifications` - Get user notifications
- `POST /api/notifications/mark-read` - Mark as read
- `DELETE /api/notifications/:id` - Delete notification

## 🔐 Authentication & Authorization

### User Roles

- **OBSERVER** - Read-only access to public data
- **FIGHTER** - Access to own profile and events
- **PROMOTER** - Event management and fighter oversight
- **ADMIN** - Full system access

### JWT Tokens

- Access token: 7 days validity
- Refresh token: 30 days validity
- Automatic token refresh middleware

## 🌐 WebSocket Events

Real-time updates for:

- **Fight Updates** - Round-by-round progress
- **Notifications** - Instant alerts
- **Timeline Events** - Pre-fight activities
- **Medical Updates** - Health status changes

## 📊 Background Jobs

Automated tasks using cron:

- **Medical Checks** - Hourly health monitoring
- **Weight Monitoring** - 6-hour weight compliance checks
- **Notification Cleanup** - Daily expired notification removal

## 🧪 Development

### Available Scripts

```bash
pnpm dev          # Start development server with hot reload
pnpm build        # Build for production
pnpm start        # Start production server
pnpm test         # Run tests
pnpm lint         # Lint code
pnpm lint:fix     # Fix linting issues
```

### Database Commands

```bash
pnpm db:generate  # Generate Prisma client
pnpm db:push      # Push schema changes
pnpm db:migrate   # Run migrations
pnpm db:seed      # Seed database
pnpm db:studio    # Open Prisma Studio
```

### Code Quality

- **ESLint** - Code linting and formatting
- **TypeScript** - Strict type checking
- **Prettier** - Code formatting (via ESLint)

## 🚀 Production Deployment

### Environment Variables

Ensure all production environment variables are set:

```bash
NODE_ENV=production
DATABASE_URL=your-production-db-url
JWT_SECRET=your-production-jwt-secret
FRONTEND_URL=your-production-frontend-url
```

### Build and Deploy

```bash
pnpm build
pnpm start
```

### Health Check

The API provides a health check endpoint:

```
GET /health
```

Returns server status, uptime, and environment information.

## 🔒 Security Features

- **Helmet** - Security headers
- **CORS** - Cross-origin resource sharing
- **Rate Limiting** - API abuse protection
- **Input Validation** - Zod schema validation
- **SQL Injection Protection** - Prisma ORM
- **JWT Security** - Secure token handling

## 📈 Performance

- **Compression** - Response compression
- **Connection Pooling** - Database connection management
- **Efficient Queries** - Prisma query optimization
- **Caching Ready** - Redis integration ready

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📝 License

MIT License - see LICENSE file for details

## 🆘 Support

For issues and questions:

1. Check the documentation
2. Search existing issues
3. Create a new issue with detailed information

## 🔮 Future Enhancements

- **Redis Caching** - Performance optimization
- **GraphQL API** - Alternative to REST
- **Microservices** - Service decomposition
- **Kubernetes** - Container orchestration
- **Monitoring** - APM and logging integration
- **AI Integration** - Smart fight predictions
