# 🚀 Aberdeen Life - Setup Guide

## Prerequisites
- Node.js 18+ installed
- pnpm installed (`npm install -g pnpm`)
- Supabase account and project

## Step-by-Step Setup

### 1. Install Dependencies
```bash
cd WORLD-SIM-main
pnpm install
```

### 2. Configure Environment
1. Copy the environment template:
   ```bash
   cp env.example .env.local
   ```

2. Update `.env.local` with your Supabase credentials:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://kellofcosuowdwdwqyeq.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImtlbGxvZmNvc3Vvd2R3ZHdxeWVxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQyMjAwMTIsImV4cCI6MjA2OTc5NjAxMn0.0oFWvl0RDw8841CeLvMGfvAMieFptK4LfHRuI1_L9KU
   ```

### 3. Set Up Supabase Database
1. Go to [https://supabase.com](https://supabase.com) and sign in
2. Navigate to your project: `kellofcosuowdwdwqyeq`
3. Go to SQL Editor in the left sidebar
4. Copy the entire contents of `supabase-schema.sql`
5. Paste and run the SQL script
6. Verify tables are created in the Table Editor

### 4. Configure Authentication
1. In Supabase dashboard, go to Authentication > Settings
2. Enable "Enable email confirmations" if you want email verification
3. Set your site URL (e.g., `http://localhost:3000` for development)
4. Add redirect URLs for your domain

### 5. Run the Development Server
```bash
pnpm dev
```

### 6. Test the Application
1. Open [http://localhost:3000](http://localhost:3000)
2. You should see the login screen
3. Create a new account or sign in
4. The game should initialize and show the main interface

## Troubleshooting

### Common Issues

#### "Missing Supabase environment variables"
- Ensure `.env.local` exists and has the correct values
- Restart the development server after changing environment variables

#### "Database connection failed"
- Verify your Supabase URL and API key are correct
- Check that the database schema was created successfully
- Ensure Row Level Security policies are in place

#### "Authentication not working"
- Check Supabase authentication settings
- Verify redirect URLs are configured correctly
- Check browser console for error messages

#### "Game not initializing"
- Check browser console for JavaScript errors
- Verify all dependencies are installed correctly
- Ensure the GameEngine is properly configured

### Development Tips

1. **Use Browser DevTools**: Check the Console and Network tabs for errors
2. **Check Supabase Logs**: Monitor real-time logs in your Supabase dashboard
3. **Verify Database**: Use Supabase Table Editor to check data is being created
4. **Clear Browser Data**: Clear localStorage if you encounter authentication issues

## Next Steps

After successful setup:

1. **Explore the Game**: Try creating a character and exploring the world
2. **Test Cloud Saves**: Verify that game saves are working with Supabase
3. **Customize Content**: Modify game data and add new features
4. **Deploy**: Set up production deployment with Vercel or similar

## Support

If you encounter issues:
1. Check the troubleshooting section above
2. Review the main README.md for detailed information
3. Check the code comments and TypeScript types
4. Create an issue in the GitHub repository

---

**Happy gaming! 🎮**
