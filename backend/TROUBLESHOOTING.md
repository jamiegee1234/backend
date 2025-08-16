# 🔧 Troubleshooting Guide

## 🚨 Database Connection Error

### **Problem**: `Database connection error → Check PostgreSQL is running and credentials in .env`

### **Solution 1: Install PostgreSQL (Recommended)**
1. **Download PostgreSQL** from [postgresql.org](https://www.postgresql.org/download/windows/)
2. **Run the installer** with default settings
3. **Set a password** for the 'postgres' user (remember this!)
4. **Keep default port 5432**
5. **Install all components** (PostgreSQL Server, pgAdmin, Command Line Tools)

### **Solution 2: Quick SQLite Setup (Alternative)**
If you want to get started immediately without PostgreSQL:
```bash
# I can modify the backend to use SQLite instead
# This requires changing the Prisma schema and dependencies
```

### **Solution 3: Docker PostgreSQL**
```bash
# Run PostgreSQL in Docker
docker run --name postgres-sports -e POSTGRES_PASSWORD=yourpassword -e POSTGRES_DB=sports_manager_db -p 5432:5432 -d postgres:15
```

## 🔌 Port Already in Use

### **Problem**: `Port already in use → Change PORT in .env or kill the process`

### **Solution 1: Change Port in .env**
Edit your `.env` file and change:
```env
PORT=5001  # or any other free port
```

### **Solution 2: Kill Process Using Port 5000**
```bash
# Find what's using port 5000
netstat -ano | findstr :5000

# Kill the process (replace XXXX with the PID from above)
taskkill /PID XXXX /F
```

### **Solution 3: Use Different Port**
```bash
# Start server on different port
pnpm dev --port 5001
```

## 🚀 Quick Fix Steps

### **Step 1: Install PostgreSQL**
- Download and install PostgreSQL
- Remember the password you set

### **Step 2: Update .env File**
```env
DATABASE_URL="postgresql://postgres:YOUR_PASSWORD@localhost:5432/sports_manager_db"
JWT_SECRET="your-super-secret-jwt-key-here"
PORT=5000
```

### **Step 3: Create Database**
```bash
# Open pgAdmin or use psql command line
# Create database: sports_manager_db
```

### **Step 4: Test Connection**
```bash
pnpm db:generate
pnpm db:push
```

## 🔍 Check Current Status

### **PostgreSQL Status**
```bash
# Check if PostgreSQL service is running
Get-Service -Name "*postgres*"

# Check if port 5432 is listening
netstat -an | findstr :5432
```

### **Port 5000 Status**
```bash
# Check if port 5000 is in use
netstat -ano | findstr :5000
```

## 📞 Need Help?

If you're still having issues:
1. **Check Windows Event Viewer** for PostgreSQL errors
2. **Verify firewall settings** aren't blocking PostgreSQL
3. **Try running as Administrator** if permission issues
4. **Check PostgreSQL logs** in `C:\Program Files\PostgreSQL\[version]\data\pg_log`

## 🎯 Next Steps After Fix

1. ✅ PostgreSQL running on port 5432
2. ✅ Database `sports_manager_db` created
3. ✅ `.env` file updated with correct credentials
4. ✅ Run `pnpm db:generate`
5. ✅ Run `pnpm db:push`
6. ✅ Run `pnpm db:seed`
7. ✅ Run `pnpm dev`
8. 🎉 Backend running on http://localhost:5000
