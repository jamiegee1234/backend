# 🚀 Development Workflow Guide

## 🎯 **Daily Development Workflow**

### **1. Morning Setup**
```bash
# Navigate to project
cd "C:\Users\mcjam\Downloads\WORLD-SIM-main\WORLD-SIM-main"

# Check Git status
git status

# Pull latest changes (if working with team)
git pull origin main

# Start backend (if needed)
cd backend
pnpm dev

# Start frontend (in new terminal)
cd ..
pnpm dev
```

### **2. Development Session**
```bash
# Create feature branch
git checkout -b feature/new-feature-name

# Make changes and test
# Use Cursor AI for code assistance

# Stage changes
git add .

# Commit with descriptive message
git commit -m "feat: add new feature description"

# Push to remote
git push origin feature/new-feature-name
```

### **3. Code Review & Merge**
```bash
# Create pull request on GitHub/GitLab
# Review code changes
# Merge to main branch
# Delete feature branch
```

## 🔧 **Cursor AI Integration**

### **A. Project Context Setup**
1. **Open Project in Cursor**
   - File → Open Folder → Select project directory
   - Cursor will read `.cursorrules` for context

2. **Use Cursor AI Commands**
   - `Cmd/Ctrl + K` - Chat with AI
   - `Cmd/Ctrl + L` - Edit code with AI
   - `Cmd/Ctrl + I` - Inline AI assistance

3. **AI Prompts for Common Tasks**
   ```
   "Help me create a new React component for fighter stats"
   "Review this TypeScript code for best practices"
   "Optimize this database query with Prisma"
   "Add error handling to this API endpoint"
   ```

### **B. AI-Assisted Development**
- **Code Generation**: Ask AI to generate boilerplate code
- **Bug Fixing**: Describe issues and get AI suggestions
- **Refactoring**: Ask AI to improve existing code
- **Documentation**: Generate JSDoc comments and README updates

## 📁 **Project Structure Understanding**

### **Frontend Architecture**
```
/app                    # Next.js pages and routing
/components             # Reusable React components
  /ui                   # Base UI components (buttons, forms, etc.)
  /combat               # Combat-related components
  /career               # Career management components
  /character            # Character creation/management
/lib                    # Utility functions and game logic
/styles                 # Global CSS and Tailwind config
```

### **Backend Architecture**
```
/backend                # Express.js server
  /src
    /controllers        # Request handlers
    /services          # Business logic
    /routes            # API endpoint definitions
    /middleware        # Authentication, validation, etc.
    /types             # TypeScript type definitions
    /schemas           # Zod validation schemas
  /prisma              # Database schema and migrations
```

### **Game Engine**
```
/lib/game
  /combat              # Fight simulation engines
  /career              # Career progression systems
  /character           # Character management
  /world               # World generation and management
```

## 🧪 **Testing Strategy**

### **Unit Tests**
```bash
# Run tests
pnpm test

# Test specific file
pnpm test -- FighterService.test.ts

# Watch mode
pnpm test --watch
```

### **API Testing**
```bash
# Test backend endpoints
curl http://localhost:5000/api/fighters

# Use Postman or Insomnia for complex API testing
```

### **Frontend Testing**
```bash
# Run component tests
pnpm test:components

# E2E testing with Playwright
pnpm test:e2e
```

## 🔒 **Security Checklist**

- [ ] Input validation with Zod schemas
- [ ] JWT token validation
- [ ] Role-based access control
- [ ] SQL injection prevention (Prisma handles this)
- [ ] Rate limiting on API endpoints
- [ ] CORS configuration
- [ ] Environment variable security

## 📊 **Performance Monitoring**

### **Backend Metrics**
- API response times
- Database query performance
- Memory usage
- Error rates

### **Frontend Metrics**
- Component render times
- Bundle size
- Page load performance
- User interaction responsiveness

## 🚀 **Deployment Workflow**

### **Development**
```bash
pnpm dev              # Start development server
```

### **Staging**
```bash
pnpm build            # Build for production
pnpm start            # Start production server
```

### **Production**
```bash
# Use PM2 or similar process manager
pm2 start ecosystem.config.js

# Or Docker deployment
docker-compose up -d
```

## 📝 **Documentation Standards**

### **Code Comments**
```typescript
/**
 * Simulates a fight between two fighters
 * @param fighter1 - First fighter data
 * @param fighter2 - Second fighter data
 * @param rounds - Number of rounds to simulate
 * @returns Fight result with detailed statistics
 */
export function simulateFight(
  fighter1: Fighter,
  fighter2: Fighter,
  rounds: number = 12
): FightResult {
  // Implementation...
}
```

### **README Updates**
- Update when adding new features
- Document API changes
- Include setup instructions
- Add troubleshooting guides

## 🔄 **Continuous Integration**

### **Pre-commit Hooks**
```bash
# Lint code
pnpm lint

# Run tests
pnpm test

# Check types
pnpm type-check

# Format code
pnpm format
```

### **Automated Checks**
- Code quality (ESLint)
- Type safety (TypeScript)
- Test coverage
- Security vulnerabilities

## 🎮 **Game Development Tips**

### **Fight Simulation**
- Use realistic algorithms
- Consider fighter attributes
- Implement random factors
- Balance gameplay mechanics

### **Career Progression**
- Meaningful advancement paths
- Balanced difficulty curves
- Engaging storylines
- Player choice consequences

### **Performance Optimization**
- Efficient algorithms for calculations
- Proper state management
- Optimized rendering
- Smart caching strategies
